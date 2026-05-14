import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { progressAPI, adminAPI } from '../services/api';
import { moduleAPI } from '../services/moduleAPI';




interface ProgressRecord {
  _id: string;
  teacherId?: {
    _id: string;
    name: string;
    email: string;
    school: string;
  };
  courseName?: string; // backward compatibility
  moduleId?: string | { _id?: string; title?: string; courseName?: string };
  progress: number;
  completed: boolean;
  createdAt: string;
}


interface TeacherProgress {
  id: string;
  name: string;
  email: string;
  school: string;
  overallProgress: number;
  completedModules: number;
  isCompleted: boolean;
  lastActivity: string | null;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState<TeacherProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterSchool, setFilterSchool] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [schools, setSchools] = useState<string[]>([]);






  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  useEffect(() => {
    fetchAllProgress();
  }, []);

  const fetchAllProgress = async () => {
    try {
      setLoading(true);

      const [progressRes, modulesRes] = await Promise.all([
        progressAPI.getAllProgress(),
        moduleAPI.getAllModules(),
      ]);

      const progressData: ProgressRecord[] = progressRes.data;
      const modules = modulesRes.data ?? [];
      const totalModules = modules.length;

      console.log('Admin all-progress data:', progressData);



      const teacherMap = new Map<string, {
        name: string;
        email: string;
        school: string;
        progressRecords: ProgressRecord[];
      }>();

      progressData.forEach(record => {
        const tid = record.teacherId?._id;
        if (!tid) return;

        let teacherData = teacherMap.get(tid);
        if (!teacherData) {
          teacherData = {
            name: record.teacherId!.name,
            email: record.teacherId!.email,
            school: record.teacherId!.school,
            progressRecords: []
          };
          teacherMap.set(tid, teacherData);
        }
        teacherData.progressRecords.push(record);
      });

      const teacherList: TeacherProgress[] = [];

      teacherMap.forEach((data, id) => {
        const teacherProgress = data.progressRecords;

        // Build valid module keys from GET /api/modules.
        const validModuleIds = new Set<string>();
        const validTitles = new Map<string, string>(); // normalized title -> moduleId
        (modulesRes.data ?? modulesRes.data ?? []).forEach((m: any) => {
          if (m?._id) validModuleIds.add(String(m._id));
          if (m?.title) validTitles.set(String(m.title).trim().toLowerCase(), String(m._id ?? m.title));
        });

        // Deduplicate by teacher + module key (normalized to module existence).
        const latestByNormalizedKey = new Map<string, { record: ProgressRecord; moduleIdOrTitleKey: string }>();

        const getRecordModuleNormalizedKey = (p: ProgressRecord) => {
          const anyP = p as any;

          // 1) moduleId primary
          const mid = anyP.moduleId;
          if (mid) {
            if (typeof mid === 'string') {
              const idKey = String(mid);
              if (validModuleIds.has(idKey)) return { key: idKey, kind: 'id' as const };
            } else if (typeof mid === 'object') {
              const idFromObj = mid?._id ? String(mid._id) : null;
              if (idFromObj && validModuleIds.has(idFromObj)) return { key: idFromObj, kind: 'id' as const };
            }
          }

          // 2) legacy courseName fallback (match to real module.title)
          const courseName = anyP.courseName ?? p.courseName;
          if (courseName) {
            const norm = String(courseName).trim().toLowerCase();
            if (validTitles.has(norm)) return { key: validTitles.get(norm)!, kind: 'title' as const };
          }

          return null;
        };

        const getRecordLatestDate = (p: ProgressRecord) => {
          const anyP = p as any;
          const completedAt = anyP.completedAt ? new Date(anyP.completedAt).getTime() : null;
          const createdAt = p.createdAt ? new Date(p.createdAt).getTime() : null;
          const ts = completedAt ?? createdAt;
          return typeof ts === 'number' ? ts : 0;
        };

        // Debug: print all records + keys
        console.log('Teacher:', data.name);
        console.log('All Progress Records:', teacherProgress);
        console.log('Total Modules (from /api/modules):', totalModules);

        teacherProgress.forEach((p: ProgressRecord) => {

          const keyInfo = getRecordModuleNormalizedKey(p);
          const rawModuleId = (p as any).moduleId;
          const rawCourseName = (p as any).courseName;
          const recordLatestTs = getRecordLatestDate(p);

          console.log('Record:', {
            moduleId: rawModuleId,
            courseName: rawCourseName,
            completed: p.completed,
            createdAt: p.createdAt,
            completedAt: (p as any).completedAt,
            normalizedKey: keyInfo?.key ?? null,
            latestTs: recordLatestTs
          });

          if (!keyInfo) return;

          const existing = latestByNormalizedKey.get(keyInfo.key);
          if (!existing) {
            latestByNormalizedKey.set(keyInfo.key, { record: p, moduleIdOrTitleKey: keyInfo.key });
            return;
          }

          const existingTs = getRecordLatestDate(existing.record);
          if (recordLatestTs >= existingTs) {
            latestByNormalizedKey.set(keyInfo.key, { record: p, moduleIdOrTitleKey: keyInfo.key });
          }
        });

        // Count completed modules based only on latest valid module records
        let completedModules = 0;
        latestByNormalizedKey.forEach(({ record }, key) => {
          if (record.completed === true) completedModules += 1;
          console.log('Latest for key:', key, 'latest.completed:', record.completed);
        });

        const completionPercentage = Math.min(
          Math.round((completedModules / Math.max(totalModules, 1)) * 100),
          100
        );

        console.log('Completed Modules Count:', completedModules);
        console.log('Completion %:', completionPercentage);

        // Status logic per requirements.
        const isCompleted = completionPercentage === 100;



        // Last activity: latest date among that teacher’s latest-per-module records.
        let latestActivityTs = 0;
        latestByNormalizedKey.forEach(({ record }) => {
          latestActivityTs = Math.max(latestActivityTs, getRecordLatestDate(record));
        });


        const lastActivity = latestActivityTs
          ? new Date(latestActivityTs).toLocaleDateString()
          : null;

        teacherList.push({
          id,
          name: data.name,
          email: data.email,
          school: data.school,
          overallProgress: completionPercentage,
          completedModules,
          isCompleted,
          lastActivity
        });
      });


      // Add teachers with no progress
      const teachersResp = await adminAPI.getTeachers();
      teachersResp.data.forEach((t: any) => {
        if (!teacherMap.has(t.id)) {
          teacherList.push({
            id: t.id,
            name: t.name,
            email: t.email,
            school: t.school,
            overallProgress: 0,
            completedModules: 0,
            isCompleted: false,
            lastActivity: null
          });
        }
      });


      setTeachers(teacherList);
      const uniqueSchools = [...new Set(teacherList.map(t => t.school))];
      setSchools(uniqueSchools);
    } catch (error) {
      console.error('Failed to fetch data', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredTeachers = teachers.filter(t => 
    (!filterSchool || t.school === filterSchool) &&
    (!filterStatus || 
      (filterStatus === 'completed' && t.isCompleted) ||
      (filterStatus === 'in-progress' && !t.isCompleted))
  );

  const exportCSV = () => {
    const headers = ['Name', 'School', 'Completion %', 'Status', 'Last Activity'];
    const csvContent = [
      headers.join(','),
      ...filteredTeachers.map(t => [
        `"${t.name}"`,
        t.school,
        t.overallProgress,
        t.isCompleted ? 'Completed' : 'In Progress',
        t.lastActivity || 'No activity'
      ].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'teacher_progress.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const statusColor = (progress: number, completed: boolean) => {
    if (completed) return 'status-completed';
    if (progress >= 60) return 'status-progress';
    return 'status-not-started';
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center p-8 text-lg bg-slate-200">Loading dashboard...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-200 p-8">
      <div className="max-w-7xl mx-auto">

        <header className="mb-12 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Admin Dashboard</h1>
            <p className="text-xl text-slate-600">Real-time teacher training completion tracking</p>
          </div>
          <button 
            onClick={handleLogout}
            className="btn-secondary px-6 py-3 text-sm font-semibold rounded-xl hover:shadow-md transition-all ml-auto"
            title="Logout"
          >
            Logout
          </button>
        </header>

        <div className="card p-8 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-8">
            <select 
              className="input-field flex-1" 
              value={filterSchool} 
              onChange={(e) => setFilterSchool(e.target.value)}
            >
              <option value="">All Schools</option>
              {schools.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <select 
              className="input-field flex-1" 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="">All Status</option>
              <option value="completed">✅ Completed</option>
              <option value="in-progress">⏳ In Progress</option>
            </select>
            <button 
              className="btn-primary px-8 py-3 font-semibold whitespace-nowrap"
              onClick={exportCSV}
            >
              📊 Export CSV
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b-2 border-gray-200">
                  <th className="p-6 text-left font-bold text-slate-900 uppercase tracking-wider text-sm">Teacher</th>


                  <th className="p-6 text-left font-bold text-slate-900 uppercase tracking-wider text-sm">School</th>
                  <th className="p-6 text-left font-bold text-slate-900 uppercase tracking-wider text-sm">Completion</th>
                  <th className="p-6 text-left font-bold text-slate-900 uppercase tracking-wider text-sm">Status</th>
                  <th className="p-6 text-left font-bold text-slate-900 uppercase tracking-wider text-sm">Last Activity</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeachers.map((teacher) => (
                  <tr key={teacher.id} className="border-b border-gray-100 hover:bg-slate-100 transition-colors">
                    <td className="p-6 font-semibold text-slate-900">{teacher.name}</td>

                    <td className="p-6">
                      <span className="px-4 py-2 bg-gray-100 text-slate-700 rounded-full text-sm font-semibold border border-gray-200">
                        {teacher.school}
                      </span>
                    </td>
                    <td className="p-6">
                      <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center shadow-md">
                        <span className="text-sm font-bold text-white">
                          {teacher.overallProgress}%
                        </span>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className={`px-4 py-2 rounded-full text-sm font-semibold shadow-sm ${statusColor(teacher.overallProgress, teacher.isCompleted)}`}>
                        {teacher.isCompleted ? '✅ Completed' : '⏳ In Progress'}
                      </span>
                    </td>
                    <td className="p-6 text-slate-600 font-medium">
                      {teacher.lastActivity || 'No activity'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredTeachers.length === 0 && !loading && (
            <div className="text-center py-16 text-slate-500 bg-slate-200 rounded-2xl mt-8 shadow-sm">
              <div className="text-6xl mb-4">📊</div>

              <h3 className="text-2xl font-bold text-slate-600 mb-2">No matching teachers</h3>
              <p>Try adjusting your filters</p>
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="card-premium p-8">
              <h3 className="text-lg font-bold text-slate-900 mb-2">Completed Training</h3>
              <div className="text-3xl font-black text-emerald-600">{teachers.filter(t => t.isCompleted).length}</div>
            </div>
            <div className="card-premium p-8">
              <h3 className="text-lg font-bold text-slate-900 mb-2">Total Teachers</h3>
              <div className="text-3xl font-black text-indigo-600">{teachers.length}</div>
            </div>
            <div className="card-premium p-8">
              <h3 className="text-lg font-bold text-slate-900 mb-2">Avg Completion</h3>
              <div className="text-3xl font-black text-amber-600">
                {Math.round(teachers.reduce((sum, t) => sum + t.overallProgress, 0) / Math.max(teachers.length, 1))}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


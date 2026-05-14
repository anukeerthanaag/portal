import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ModulePage from "./pages/ModulePage";
import AdminDashboard from "./pages/AdminDashboard";

interface ProtectedRouteProps {
  children: React.ReactElement;
  requiredRole: string;
}

function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const user = localStorage.getItem('user');
  const parsedUser = user ? JSON.parse(user) : null;
  
  if (!parsedUser) {
    return <Navigate to="/" replace />;
  }
  
  if (parsedUser.role !== requiredRole) {
    const redirectPath = parsedUser.role === 'admin' ? '/admin' : '/dashboard';
    return <Navigate to={redirectPath} replace />;
  }
  
  return children;
}

function App() {
  return (
    <div className="min-h-screen bg-slate-200 font-sans">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute requiredRole="teacher">
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/module/:id" 
          element={
            <ProtectedRoute requiredRole="teacher">
              <ModulePage />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </div>
  );
}

export default App;


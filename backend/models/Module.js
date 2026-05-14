const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
    },
    options: {
      type: [String],
      required: true,
      validate: {
        validator: function (value) {
          return Array.isArray(value) && value.length >= 2;
        },
        message: 'Options must be an array with at least 2 options.',
      },
      // Ensure each option is trimmed
      set: (options) => options.map((o) => (typeof o === 'string' ? o.trim() : o)),
    },
    correctAnswer: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const ModuleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    description: {
      type: String,
      default: undefined,
      trim: true,
    },
    // YouTube embed link (e.g. https://www.youtube.com/embed/VIDEO_ID)
    videoUrl: {
      type: String,
      default: undefined,
      trim: true,
    },
    duration: {
      type: String,
      default: undefined,
      trim: true,
    },
    questions: {
      type: [QuestionSchema],
      default: [],
    },
  },
  {
    timestamps: true,
    strict: true,
  }
);

module.exports = mongoose.model('Module', ModuleSchema);


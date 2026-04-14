const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  question: String,
  options: [String],
  correct: Number,
  explanation: String
});

const summarySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  videoUrl: {
    type: String,
    required: true
  },
  videoTitle: {
    type: String,
    default: 'Untitled Video'
  },
  summary: {
    type: String,
    required: true
  },
  keyPoints: [String],
  quiz: [quizSchema]
}, { timestamps: true });

module.exports = mongoose.model('Summary', summarySchema);







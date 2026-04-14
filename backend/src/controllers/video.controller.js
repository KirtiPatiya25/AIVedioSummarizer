const { getVideoId } = require('../services/transcript.service');
const { summarizeVideo } = require('../services/openai.service');
const Summary = require('../models/Summary.model');

// Summarize a video
const summarizeVideoHandler = async (req, res) => {
  try {
    const { videoUrl } = req.body;

    if (!videoUrl) {
      return res.status(400).json({ message: 'Video URL is required' });
    }

    // Step 1: Extract video ID
    const videoId = getVideoId(videoUrl);
    console.log('Video ID:', videoId);

    // Step 2: Summarize with AI
    console.log('Summarizing with AI...');
    const aiResult = await summarizeVideo(videoId, videoUrl);

    // Step 3: Save to MongoDB
    const saved = await Summary.create({
      user: req.userId,
      videoUrl,
      videoTitle: aiResult.title || 'YouTube Video',
      summary: aiResult.summary,
      keyPoints: aiResult.keyPoints,
      quiz: aiResult.quiz
    });

    res.status(201).json({
      message: 'Video summarized successfully!',
      data: saved
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all summaries for logged in user
const getUserSummaries = async (req, res) => {
  try {
    const summaries = await Summary.find({ user: req.userId })
      .sort({ createdAt: -1 });

    res.json({ data: summaries });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single summary by ID
const getSummaryById = async (req, res) => {
  try {
    const summary = await Summary.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!summary) {
      return res.status(404).json({ message: 'Summary not found' });
    }

    res.json({ data: summary });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a summary
const deleteSummary = async (req, res) => {
  try {
    const summary = await Summary.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!summary) {
      return res.status(404).json({ message: 'Summary not found' });
    }

    res.json({ message: 'Summary deleted successfully' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  summarizeVideoHandler,
  getUserSummaries,
  getSummaryById,
  deleteSummary
};




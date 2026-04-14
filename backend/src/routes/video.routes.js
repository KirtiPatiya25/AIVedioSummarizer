const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');
const {
  summarizeVideoHandler,
  getUserSummaries,
  getSummaryById,
  deleteSummary
} = require('../controllers/video.controller');

router.post('/summarize', protect, summarizeVideoHandler);
router.get('/history', protect, getUserSummaries);
router.get('/:id', protect, getSummaryById);
router.delete('/:id', protect, deleteSummary);

module.exports = router;


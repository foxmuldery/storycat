const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { saveProgress, getProgress } = require('../controllers/progressController');

router.post('/', protect, saveProgress);
router.get('/', protect, getProgress);

module.exports = router;
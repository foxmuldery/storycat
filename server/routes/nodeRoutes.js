const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  createNode,
  updateNode,
  getNodes
} = require('../controllers/nodeController');

router.post('/', protect, createNode);
router.put('/:nodeId', protect, updateNode);
router.get('/', protect, getNodes);

module.exports = router;
const mongoose = require('mongoose');

const storyNodeSchema = new mongoose.Schema({
  nodeId: {
    type: String,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['character', 'conflict', 'dialogue', 'scene', 'plot'],
    required: true
  },
  promptTemplate: String,
  nextNode: String,
  requirements: {
    type: Map,
    of: String
  }
});

module.exports = mongoose.model('StoryNode', storyNodeSchema);
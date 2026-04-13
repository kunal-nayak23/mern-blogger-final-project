const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  comment: String, 
  subject: String,
  status: String,
  arti_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Posts'
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Users'
  },
  created: {
    type: Date,
    default: Date.now
  },
});

module.exports = mongoose.model('Comments', commentSchema);
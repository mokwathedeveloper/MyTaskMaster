const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true, enum: ['Work', 'Personal', 'Urgent'] },
  deadline: { type: Date, required: true },
  status: { type: String, required: true, enum: ['Complete', 'Incomplete'], default: 'Incomplete' },
}, { timestamps: true });

taskSchema.virtual('isOverdue').get(function () {
  return this.deadline < new Date() && this.status === 'Incomplete';
});

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;

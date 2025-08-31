const Task = require('../models/Task');

const getTasks = async (req, res) => {
  const { category, status, deadline } = req.query;
  const query = { user: req.user._id };

  if (category) {
    query.category = category;
  }

  if (status) {
    query.status = status;
  }

  if (deadline) {
    query.deadline = { $lte: new Date(deadline) };
  }

  const tasks = await Task.find(query);
  res.json(tasks.map(task => ({ ...task.toObject(), isOverdue: task.isOverdue })));
};

const createTask = async (req, res) => {
  const { title, description, category, deadline } = req.body;

  const task = new Task({
    user: req.user._id,
    title,
    description,
    category,
    deadline,
  });

  const createdTask = await task.save();
  res.status(201).json(createdTask);
};

const getTaskById = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task && task.user.toString() === req.user._id.toString()) {
    res.json({ ...task.toObject(), isOverdue: task.isOverdue });
  } else {
    res.status(404).json({ message: 'Task not found' });
  }
};

const updateTask = async (req, res) => {
  const { title, description, category, deadline, status } = req.body;

  const task = await Task.findById(req.params.id);

  if (task && task.user.toString() === req.user._id.toString()) {
    task.title = title || task.title;
    task.description = description || task.description;
    task.category = category || task.category;
    task.deadline = deadline || task.deadline;
    task.status = status || task.status;

    const updatedTask = await task.save();
    res.json(updatedTask);
  } else {
    res.status(404).json({ message: 'Task not found' });
  }
};

const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task && task.user.toString() === req.user._id.toString()) {
    await task.remove();
    res.json({ message: 'Task removed' });
  } else {
    res.status(404).json({ message: 'Task not found' });
  }
};

module.exports = { getTasks, createTask, getTaskById, updateTask, deleteTask };

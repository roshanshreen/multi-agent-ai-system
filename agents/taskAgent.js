const Task = require('../models/task');

exports.createTask = async (message) => {
  const task = new Task({
    title: message
  });

  await task.save();

  return "✅ Task created by Task Agent";
};
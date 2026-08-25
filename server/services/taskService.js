const Task = require('../models/Task');

const getAllTasks = async () => {
    const tasks = await Task.find();

    return tasks;
};

const createTask = async (taskData) => {
    const task = await Task.create(taskData);

    return task;
};

module.exports = {
    getAllTasks,
    createTask
};
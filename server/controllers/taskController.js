const taskService = require('../services/taskService');


const getTasks = async (req, res) => {
    const tasks = await taskService.getAllTasks();

    res.json(tasks);
};


const getTaskById = (req, res) => {
    const taskId = req.params.id;

    res.json({
        message: `You requested task ${taskId}`
    });
};


const createTask = (req, res) => {
    const newTask = req.body;

    res.status(201).json({
        message: 'Task created successfully',
        task: newTask
    });
};


module.exports = {
    getTasks,
    getTaskById,
    createTask
};
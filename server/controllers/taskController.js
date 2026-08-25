const taskService = require('../services/taskService');

const getTasks = async (req, res) => {
    try {
        const tasks = await taskService.getAllTasks();

        res.json(tasks);
    } catch (error) {
        res.status(500).json({
            message: 'Failed to retrieve tasks',
            error: error.message
        });
    }
};

const getTaskById = (req, res) => {
    const taskId = req.params.id;

    res.json({
        message: `You requested task ${taskId}`
    });
};

const createTask = async (req, res) => {
    try {
        const task = await taskService.createTask(req.body);

        res.status(201).json({
            message: 'Task created successfully',
            task: task
        });
    } catch (error) {
        res.status(500).json({
            message: 'Failed to create task',
            error: error.message
        });
    }
};

module.exports = {
    getTasks,
    getTaskById,
    createTask
};
const taskService = require('../services/taskService');


const getTasks = async (req, res, next) => {
    try {
        const result = await taskService.getAllTasks(
            req.query,
            req.user.userId
        );

        res.json(result);
    } catch (error) {
        next(error);
    }       
};


const getTaskById = async (req, res, next) => {
    try {
        const task = await taskService.getTaskById(
            req.params.id,
            req.user.userId
        );

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.json(task);
    } catch (error) {
        next(error);
    }
};


const createTask = async (req, res, next) => {
    try {
        const task = await taskService.createTask(
            req.body,
            req.user.userId
        );

        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
};


const updateTask = async (req, res, next) => {
    try {
        const task = await taskService.updateTask(
            req.params.id,
            req.body,
            req.user.userId
        );

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.json(task);
    } catch (error) {
        next(error);
    }
};


const deleteTask = async (req, res, next) => {
    try {
        const task = await taskService.deleteTask(
            req.params.id,
            req.user.userId
        );

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.json({
            message: 'Task deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};


module.exports = {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
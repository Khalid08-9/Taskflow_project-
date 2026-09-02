const Task = require('../models/Task');

const getAllTasks = async (query) => {
    const {
        page = 1,
        limit = 10,
        status,
        priority
    } = query;

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    const filter = {};

    if (status) {
        filter.status = status;
    }

    if (priority) {
        filter.priority = priority;
    }

    const skip = (pageNumber - 1) * limitNumber;

    const tasks = await Task.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNumber);

    const totalTasks = await Task.countDocuments(filter);

    return {
        tasks,
        pagination: {
            currentPage: pageNumber,
            limit: limitNumber,
            totalTasks,
            totalPages: Math.ceil(totalTasks / limitNumber)
        }
    };
};
const getTaskById = async (taskId) => {
    const task = await Task.findById(taskId);

    return task;
};

const createTask = async (taskData, userId) => {
    return await Task.create({
        ...taskData,
        createdBy: userId
    });
};

const updateTask = async (taskId, taskData) => {
    const task = await Task.findByIdAndUpdate(
        taskId,
        taskData,
        {
            new: true,
            runValidators: true
        }
    );

    return task;
};

const deleteTask = async (taskId) => {
    const task = await Task.findByIdAndDelete(taskId);

    return task;
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
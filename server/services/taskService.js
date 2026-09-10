const Task = require('../models/Task');

const getAllTasks = async (query, userId) => {
    const {
        page = 1,
        limit = 10,
        status,
        priority
    } = query;

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    const filter = {
        createdBy: userId
    };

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


const getTaskById = async (taskId, userId) => {
    return await Task.findOne({
        _id: taskId,
        createdBy: userId
    });
};


const createTask = async (taskData, userId) => {
    return await Task.create({
        ...taskData,
        createdBy: userId
    });
};


const updateTask = async (taskId, taskData, userId) => {
    return await Task.findOneAndUpdate(
        {
            _id: taskId,
            createdBy: userId
        },
        taskData,
        {
            new: true,
            runValidators: true
        }
    );
};


const deleteTask = async (taskId, userId) => {
    return await Task.findOneAndDelete({
        _id: taskId,
        createdBy: userId
    });
};


module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
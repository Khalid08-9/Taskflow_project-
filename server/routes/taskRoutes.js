const express = require('express');

const {
    getTasks,
    getTaskById,
    createTask
} = require('../controllers/taskController');

const router = express.Router();

router.get('/', getTasks);

router.get('/:id', getTaskById);

router.post('/', createTask);

module.exports = router;
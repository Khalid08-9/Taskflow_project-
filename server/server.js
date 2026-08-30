require('dotenv').config();

const express = require('express');

const taskRoutes = require('./routes/taskRoutes');
const connectDatabase = require('./config/database');
const errorHandler = require('./middleware/errorHandler');
const authRoutes = require('./routes/authRoutes');

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to TaskFlow API!');
});

app.use('/api/tasks', taskRoutes);
app.use('/api/auth', authRoutes);

app.use(errorHandler);
const startServer = async () => {
    try {
        await connectDatabase();

        app.listen(PORT, () => {
            console.log(`TaskFlow server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error.message);
    }
};

startServer();
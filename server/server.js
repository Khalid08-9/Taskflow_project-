const express = require('express');

const taskRoutes = require('./routes/taskRoutes');

const app = express();

const PORT = 3000;


// Middleware
app.use(express.json());


// Routes
app.get('/', (req, res) => {
    res.send('Welcome to TaskFlow API!');
});

app.use('/api/tasks', taskRoutes);


// Start server
app.listen(PORT, () => {
    console.log(`TaskFlow server running on port ${PORT}`);
});
const getAllTasks = async () => {
    return [
        {
            id: 1,
            title: 'Learn Node.js',
            completed: false
        },
        {
            id: 2,
            title: 'Build TaskFlow',
            completed: false
        }
    ];
};


module.exports = {
    getAllTasks
};
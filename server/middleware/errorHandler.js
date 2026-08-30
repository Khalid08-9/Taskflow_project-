const errorHandler = (err, req, res, next) => {
    console.error(err);

    if (err.name === 'CastError') {
        return res.status(400).json({
            message: 'Invalid ID format'
        });
    }

    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors)
            .map(error => error.message);

        return res.status(400).json({
            message: 'Validation failed',
            errors
        });
    }

    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        message: err.message || 'Internal server error'
    });
};

module.exports = errorHandler;
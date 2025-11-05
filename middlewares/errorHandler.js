// middlewares/errorHandler.js
const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    // Mongoose Validation Error
    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors).map(el => el.message);
        const message = `Invalid input data. ${errors.join('. ')}`;
        return res.status(400).json({ message });
    }

    // Mongoose Cast Error (e.g., invalid ObjectId)
    if (err.name === 'CastError') {
        const message = `Resource not found with id ${err.value}`;
        return res.status(404).json({ message });
    }

    // Mongoose Duplicate Key Error
    if (err.code === 11000) {
        const value = err.errmsg.match(/(["'])(\\?.)*?\1/)[0];
        const message = `Duplicate field value: ${value}. Please use another value!`;
        return res.status(400).json({ message });
    }
    
    // Generic Server Error
    res.status(500).json({
        message: 'Something went wrong on the server.'
    });
};

module.exports = errorHandler;
const { CustomApiError } = require('../errors/custom-error');

const errorHandlerMiddleware = (err, req, res, next) => {
    if (err instanceof CustomApiError) {
        return res.status(err.statusCode)
            .json(
                { error_message: err.message, error_code: err.statusCode }
            );
    }
    return res.status(err.status || 500).json({ error_message: err.message || 'Something went wrong, please try again later', error_code: err.status || 500 });
};

module.exports = errorHandlerMiddleware;
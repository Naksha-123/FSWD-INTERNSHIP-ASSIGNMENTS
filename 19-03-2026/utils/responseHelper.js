class ResponseHelper {
    static success(res, data, message = 'Success', statusCode = 200) {
        return res.status(statusCode).json({
            success: true,
            message,
            data,
            timestamp: new Date().toISOString()
        });
    }

    static error(res, error, message = 'Error', statusCode = 500) {
        return res.status(statusCode).json({
            success: false,
            message,
            error: error.message || error,
            timestamp: new Date().toISOString()
        });
    }

    static notFound(res, message = 'Resource not found') {
        return this.error(res, { message }, message, 404);
    }

    static badRequest(res, message = 'Bad request') {
        return this.error(res, { message }, message, 400);
    }
}

module.exports = ResponseHelper;
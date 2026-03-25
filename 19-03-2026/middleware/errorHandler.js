const ResponseHelper = require('../utils/responseHelper');

class ErrorHandler {
    static handle(err, req, res, next) {
        console.error('Error:', err);
        
        // Handle specific error types
        if (err.code === 'ENOENT') {
            return ResponseHelper.notFound(res, 'File or folder not found');
        }
        
        if (err.code === 'EACCES') {
            return ResponseHelper.error(res, err, 'Permission denied', 403);
        }
        
        // Default error
        return ResponseHelper.error(res, err, err.message || 'Internal server error');
    }

    static notFound(req, res) {
        return ResponseHelper.notFound(res, `Route ${req.method} ${req.url} not found`);
    }
}

module.exports = ErrorHandler;
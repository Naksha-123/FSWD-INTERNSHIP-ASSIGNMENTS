const path = require('path');

module.exports = {
    STORAGE_PATH: path.join(__dirname, '..', 'storage'),
    CLIPBOARD_EXPIRY: 300000, // 5 minutes
    RETRIEVAL_DELAY: 3000, // 3 seconds
    PORT: 3000,
    ALLOWED_FILE_TYPES: ['*'],
    MAX_FILE_SIZE: 50 * 1024 * 1024 // 50MB
};
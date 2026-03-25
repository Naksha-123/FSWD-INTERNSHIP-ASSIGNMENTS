const FileService = require('../services/fileService');
const ResponseHelper = require('../utils/responseHelper');
const multer = require('multer');
const path = require('path');
const { STORAGE_PATH, MAX_FILE_SIZE } = require('../config/constants');
const fs = require('fs-extra');

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: async function (req, file, cb) {
        const folderPath = path.join(STORAGE_PATH, req.params.folderName);
        await fs.ensureDir(folderPath);
        cb(null, folderPath);
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: MAX_FILE_SIZE }
});

class FileController {
    static async uploadFile(req, res, next) {
        try {
            if (!req.file) {
                throw new Error('No file uploaded');
            }
            
            ResponseHelper.success(res, {
                fileName: req.file.originalname,
                folder: req.params.folderName,
                size: req.file.size
            }, 'File uploaded successfully', 201);
        } catch (error) {
            next(error);
        }
    }
    
    static async getFileInfo(req, res, next) {
        try {
            const { folderName, fileName } = req.params;
            const result = await FileService.getFileInfo(folderName, fileName);
            ResponseHelper.success(res, result);
        } catch (error) {
            next(error);
        }
    }
    
    static async deleteFile(req, res, next) {
        try {
            const { folderName, fileName } = req.params;
            const result = await FileService.deleteFile(folderName, fileName);
            ResponseHelper.success(res, result);
        } catch (error) {
            next(error);
        }
    }
    
    static getUploadMiddleware() {
        return upload.single('file');
    }
}

module.exports = FileController;
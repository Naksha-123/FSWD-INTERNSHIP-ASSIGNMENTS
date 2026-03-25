const express = require('express');
const router = express.Router();
const FileController = require('../controllers/fileController');
const Validation = require('../middleware/validation');

router.post('/upload/:folderName', 
    Validation.validateFolderName,
    FileController.getUploadMiddleware(),
    FileController.uploadFile
);

router.get('/file/:folderName/:fileName', 
    Validation.validateFolderName,
    Validation.validateItemName,
    FileController.getFileInfo
);

router.delete('/file/:folderName/:fileName', 
    Validation.validateFolderName,
    Validation.validateItemName,
    FileController.deleteFile
);

module.exports = router;
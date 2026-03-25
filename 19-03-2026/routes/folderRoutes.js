const express = require('express');
const router = express.Router();
const FolderController = require('../controllers/folderController');
const Validation = require('../middleware/validation');

router.post('/create-folder/:folderName', 
    Validation.validateFolderName, 
    FolderController.createFolder
);

router.get('/folder/:folderName', 
    Validation.validateFolderName, 
    FolderController.getFolderContents
);

router.get('/retrieve/:folderName', 
    Validation.validateFolderName, 
    FolderController.retrieveDataWithDelay
);

router.delete('/folder/:folderName', 
    Validation.validateFolderName, 
    FolderController.deleteFolder
);

module.exports = router;
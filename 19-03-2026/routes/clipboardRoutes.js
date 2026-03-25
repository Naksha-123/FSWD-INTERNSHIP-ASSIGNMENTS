const express = require('express');
const router = express.Router();
const ClipboardController = require('../controllers/clipboardController');
const Validation = require('../middleware/validation');

router.post('/operation/:operation', 
    Validation.validateOperation,
    ClipboardController.copyOrCut
);

router.post('/paste/:targetFolder', 
    Validation.validateFolderName,
    ClipboardController.paste
);

router.get('/clipboard/status', 
    ClipboardController.getClipboardStatus
);

module.exports = router;
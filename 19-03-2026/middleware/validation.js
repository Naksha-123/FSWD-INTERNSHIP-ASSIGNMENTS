class Validation {
    static validateFolderName(req, res, next) {
        const { folderName } = req.params;
        
        if (!folderName || folderName.trim() === '') {
            return res.status(400).json({
                success: false,
                error: 'Folder name is required'
            });
        }
        
        // Prevent directory traversal attacks
        if (folderName.includes('..') || folderName.includes('/') || folderName.includes('\\')) {
            return res.status(400).json({
                success: false,
                error: 'Invalid folder name'
            });
        }
        
        next();
    }

    static validateItemName(req, res, next) {
        const { itemName } = req.params;
        
        if (!itemName || itemName.trim() === '') {
            return res.status(400).json({
                success: false,
                error: 'Item name is required'
            });
        }
        
        next();
    }

    static validateOperation(req, res, next) {
        const { operation } = req.params;
        
        if (operation !== 'copy' && operation !== 'cut') {
            return res.status(400).json({
                success: false,
                error: 'Operation must be either "copy" or "cut"'
            });
        }
        
        next();
    }
}

module.exports = Validation;
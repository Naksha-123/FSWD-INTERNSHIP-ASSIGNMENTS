const path = require('path');
const fs = require('fs-extra');
const { STORAGE_PATH, CLIPBOARD_EXPIRY } = require('../config/constants');
const FileHelper = require('../utils/fileHelper');
const ResponseHelper = require('../utils/responseHelper');

// In-memory clipboard storage
let clipboard = {
    data: null,
    type: null,
    timestamp: null
};

class ClipboardController {
    static async copyOrCut(req, res, next) {
        try {
            const { operation } = req.params;
            const { sourceFolder, itemName } = req.body;
            
            const sourcePath = path.join(STORAGE_PATH, sourceFolder, itemName);
            
            // Check if source exists
            if (!await fs.pathExists(sourcePath)) {
                throw new Error('Source item not found');
            }
            
            // Store in clipboard
            clipboard = {
                data: {
                    sourcePath,
                    sourceFolder,
                    itemName,
                    isDirectory: (await fs.stat(sourcePath)).isDirectory()
                },
                type: operation,
                timestamp: Date.now()
            };
            
            ResponseHelper.success(res, {
                operation,
                item: itemName,
                sourceFolder
            }, `${operation === 'copy' ? 'Copied' : 'Cut'} '${itemName}' to clipboard`);
            
        } catch (error) {
            next(error);
        }
    }
    
    static async paste(req, res, next) {
        try {
            const { targetFolder } = req.params;
            const targetPath = path.join(STORAGE_PATH, targetFolder);
            
            // Check clipboard
            if (!clipboard.data) {
                throw new Error('Nothing in clipboard');
            }
            
            // Check clipboard expiry
            if (Date.now() - clipboard.timestamp > CLIPBOARD_EXPIRY) {
                clipboard = { data: null, type: null, timestamp: null };
                throw new Error('Clipboard expired');
            }
            
            const sourcePath = clipboard.data.sourcePath;
            const itemName = clipboard.data.itemName;
            const targetItemPath = path.join(targetPath, itemName);
            
            // Ensure target folder exists
            await FileHelper.ensureFolderExists(targetPath);
            
            // Perform paste based on operation type
            if (clipboard.type === 'copy') {
                await FileHelper.copyItem(sourcePath, targetItemPath);
                ResponseHelper.success(res, {
                    operation: 'copy',
                    item: itemName,
                    sourceFolder: clipboard.data.sourceFolder,
                    targetFolder
                }, 'Item pasted successfully (copy)');
            } else if (clipboard.type === 'cut') {
                await FileHelper.moveItem(sourcePath, targetItemPath);
                ResponseHelper.success(res, {
                    operation: 'cut',
                    item: itemName,
                    sourceFolder: clipboard.data.sourceFolder,
                    targetFolder
                }, 'Item moved successfully (cut & paste)');
            }
            
            // Clear clipboard after successful paste
            clipboard = { data: null, type: null, timestamp: null };
            
        } catch (error) {
            next(error);
        }
    }
    
    static getClipboardStatus(req, res, next) {
        try {
            const hasData = clipboard.data !== null;
            const isValid = hasData && (Date.now() - clipboard.timestamp <= CLIPBOARD_EXPIRY);
            
            ResponseHelper.success(res, {
                hasData: isValid,
                type: isValid ? clipboard.type : null,
                item: isValid ? clipboard.data?.itemName : null,
                expiresIn: isValid ? CLIPBOARD_EXPIRY - (Date.now() - clipboard.timestamp) : 0
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = ClipboardController;
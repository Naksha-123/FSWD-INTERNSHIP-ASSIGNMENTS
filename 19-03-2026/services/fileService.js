const path = require('path');
const fs = require('fs-extra');
const { STORAGE_PATH } = require('../config/constants');
const FileHelper = require('../utils/fileHelper');

class FileService {
    static async getFileInfo(folderName, fileName) {
        const filePath = path.join(STORAGE_PATH, folderName, fileName);
        
        if (!await fs.pathExists(filePath)) {
            throw new Error('File not found');
        }
        
        return await FileHelper.getItemDetails(filePath, fileName);
    }

    static async deleteFile(folderName, fileName) {
        const filePath = path.join(STORAGE_PATH, folderName, fileName);
        
        if (!await fs.pathExists(filePath)) {
            throw new Error('File not found');
        }
        
        await FileHelper.deleteItem(filePath);
        return {
            fileName,
            message: `File '${fileName}' deleted successfully`
        };
    }

    static async moveFile(sourceFolder, targetFolder, fileName) {
        const sourcePath = path.join(STORAGE_PATH, sourceFolder, fileName);
        const targetPath = path.join(STORAGE_PATH, targetFolder, fileName);
        
        if (!await fs.pathExists(sourcePath)) {
            throw new Error('Source file not found');
        }
        
        await FileHelper.ensureFolderExists(path.join(STORAGE_PATH, targetFolder));
        await FileHelper.moveItem(sourcePath, targetPath);
        
        return {
            fileName,
            sourceFolder,
            targetFolder,
            message: `File '${fileName}' moved successfully`
        };
    }

    static async copyFile(sourceFolder, targetFolder, fileName) {
        const sourcePath = path.join(STORAGE_PATH, sourceFolder, fileName);
        const targetPath = path.join(STORAGE_PATH, targetFolder, fileName);
        
        if (!await fs.pathExists(sourcePath)) {
            throw new Error('Source file not found');
        }
        
        await FileHelper.ensureFolderExists(path.join(STORAGE_PATH, targetFolder));
        await FileHelper.copyItem(sourcePath, targetPath);
        
        return {
            fileName,
            sourceFolder,
            targetFolder,
            message: `File '${fileName}' copied successfully`
        };
    }
}

module.exports = FileService;
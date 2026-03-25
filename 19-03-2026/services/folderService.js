const fs = require('fs-extra');
const path = require('path');
const { STORAGE_PATH } = require('../config/constants');
const FileHelper = require('../utils/fileHelper');

class FolderService {
    static async createFolder(folderName) {
        const folderPath = path.join(STORAGE_PATH, folderName);
        
        if (await fs.pathExists(folderPath)) {
            throw new Error('Folder already exists');
        }
        
        await FileHelper.ensureFolderExists(folderPath);
        return {
            folderName,
            folderPath,
            message: `Folder '${folderName}' created successfully`
        };
    }

    static async getFolderContents(folderName) {
        const folderPath = path.join(STORAGE_PATH, folderName);
        
        if (!await fs.pathExists(folderPath)) {
            throw new Error('Folder not found');
        }
        
        const items = await FileHelper.getFolderContents(folderPath);
        return {
            folder: folderName,
            folderPath,
            items
        };
    }

    static async deleteFolder(folderName) {
        const folderPath = path.join(STORAGE_PATH, folderName);
        
        if (!await fs.pathExists(folderPath)) {
            throw new Error('Folder not found');
        }
        
        await FileHelper.deleteItem(folderPath);
        return {
            folderName,
            message: `Folder '${folderName}' deleted successfully`
        };
    }

    static async folderExists(folderName) {
        const folderPath = path.join(STORAGE_PATH, folderName);
        return await fs.pathExists(folderPath);
    }
}

module.exports = FolderService;
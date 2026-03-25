const fs = require('fs-extra');
const path = require('path');

class FileHelper {
    static async getItemDetails(itemPath, itemName) {
        try {
            const stats = await fs.stat(itemPath);
            return {
                name: itemName,
                type: stats.isDirectory() ? 'folder' : 'file',
                size: stats.size,
                modified: stats.mtime,
                isDirectory: stats.isDirectory(),
                path: itemPath
            };
        } catch (error) {
            throw new Error(`Failed to get item details: ${error.message}`);
        }
    }

    static async getFolderContents(folderPath) {
        try {
            const items = await fs.readdir(folderPath);
            const itemsWithDetails = await Promise.all(
                items.map(async (item) => {
                    const itemPath = path.join(folderPath, item);
                    return await this.getItemDetails(itemPath, item);
                })
            );
            return itemsWithDetails;
        } catch (error) {
            throw new Error(`Failed to read folder contents: ${error.message}`);
        }
    }

    static async ensureFolderExists(folderPath) {
        await fs.ensureDir(folderPath);
    }

    static async copyItem(source, destination) {
        const stats = await fs.stat(source);
        if (stats.isDirectory()) {
            await fs.copy(source, destination);
        } else {
            await fs.copyFile(source, destination);
        }
    }

    static async moveItem(source, destination) {
        await fs.move(source, destination);
    }

    static async deleteItem(itemPath) {
        await fs.remove(itemPath);
    }
}

module.exports = FileHelper;
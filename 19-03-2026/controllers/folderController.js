const FolderService = require('../services/folderService');
const ResponseHelper = require('../utils/responseHelper');
const { RETRIEVAL_DELAY } = require('../config/constants');

class FolderController {
    static async createFolder(req, res, next) {
        try {
            const { folderName } = req.params;
            const result = await FolderService.createFolder(folderName);
            ResponseHelper.success(res, result, result.message, 201);
        } catch (error) {
            next(error);
        }
    }

    static async getFolderContents(req, res, next) {
        try {
            const { folderName } = req.params;
            const result = await FolderService.getFolderContents(folderName);
            ResponseHelper.success(res, result);
        } catch (error) {
            next(error);
        }
    }

    static async retrieveDataWithDelay(req, res, next) {
        try {
            const { folderName } = req.params;
            
            // Simulate delay as per requirement
            await new Promise(resolve => setTimeout(resolve, RETRIEVAL_DELAY));
            
            const result = await FolderService.getFolderContents(folderName);
            ResponseHelper.success(res, {
                ...result,
                retrievalDelay: RETRIEVAL_DELAY,
                message: 'Data retrieved successfully after delay'
            });
        } catch (error) {
            next(error);
        }
    }

    static async deleteFolder(req, res, next) {
        try {
            const { folderName } = req.params;
            const result = await FolderService.deleteFolder(folderName);
            ResponseHelper.success(res, result);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = FolderController;
const express = require('express');
const router = express.Router();
const logger = require('../middleware/logger');
const homeController = require('../controllers/homeController');
const aboutController = require('../controllers/aboutController');
const contactController = require('../controllers/contactController');

// Apply logger middleware to all routes
router.use(logger);

// ==================== HOME ROUTES ====================
router.get('/', homeController.getHome);
router.get('/api/home', homeController.getApiMessage);

// ==================== ABOUT ROUTES ====================
router.get('/about', aboutController.getAbout);
router.get('/api/about', aboutController.getApiMessage);

// ==================== CONTACT ROUTES ====================
router.get('/contact', contactController.getContact);
router.get('/api/contact', contactController.getApiMessage);
router.post('/api/contact', contactController.postContact);

// ==================== 404 HANDLER ====================
// This catches any unmatched /api/* routes
router.use('/api', (req, res) => {
    res.status(404).json({
        error: "API endpoint not found",
        status: "error",
        requestedPath: req.originalUrl,
        message: `The endpoint ${req.originalUrl} does not exist`
    });
});

module.exports = router;
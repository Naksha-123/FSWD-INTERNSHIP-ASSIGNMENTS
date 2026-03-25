const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs-extra');

// Import routes
const folderRoutes = require('./routes/folderRoutes');
const fileRoutes = require('./routes/fileRoutes');
const clipboardRoutes = require('./routes/clipboardRoutes');

// Import middleware
const ErrorHandler = require('./middleware/errorHandler');

// Import config
const { STORAGE_PATH, PORT } = require('./config/constants');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Ensure storage directory exists
fs.ensureDirSync(STORAGE_PATH);

// Routes
app.use('/api', folderRoutes);
app.use('/api', fileRoutes);
app.use('/api', clipboardRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Folder Architect Server is running',
        storagePath: STORAGE_PATH,
        timestamp: new Date().toISOString()
    });
});

// 404 handler
app.use(ErrorHandler.notFound);

// Error handler
app.use(ErrorHandler.handle);

// Start server
app.listen(PORT, () => {
    console.log('='.repeat(60));
    console.log('📁 Folder Architect Server');
    console.log('='.repeat(60));
    console.log(`✅ Server running on: http://localhost:${PORT}`);
    console.log(`📂 Storage location: ${STORAGE_PATH}`);
    console.log(`🖥️  Frontend: http://localhost:${PORT}`);
    console.log('='.repeat(60));
});
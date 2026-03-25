const aboutController = {
    getAbout: (req, res) => {
        res.sendFile('about.html', { root: './public' });
    },
    
    getApiMessage: (req, res) => {
        res.json({
            message: "This is the About page API endpoint!",
            description: "Learn more about our server",
            timestamp: new Date().toISOString(),
            status: "success"
        });
    }
};

module.exports = aboutController;
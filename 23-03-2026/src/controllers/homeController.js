const homeController = {
    getHome: (req, res) => {
        res.sendFile('index.html', { root: './public' });
    },
    
    getApiMessage: (req, res) => {
        res.json({
            message: "Welcome to the Home API!",
            timestamp: new Date().toISOString(),
            status: "success"
        });
    }
};

module.exports = homeController;
const contactController = {
    getContact: (req, res) => {
        res.sendFile('contact.html', { root: './public' });
    },
    
    getApiMessage: (req, res) => {
        res.json({
            message: "Contact us at: example@email.com",
            phone: "+1 (555) 123-4567",
            timestamp: new Date().toISOString(),
            status: "success"
        });
    },
    
    postContact: (req, res) => {
        const { name, email, message } = req.body;
        console.log('Contact form submission:', { name, email, message });
        
        res.json({
            message: "Thank you for contacting us!",
            data: { name, email, message },
            timestamp: new Date().toISOString(),
            status: "success"
        });
    }
};

module.exports = contactController;
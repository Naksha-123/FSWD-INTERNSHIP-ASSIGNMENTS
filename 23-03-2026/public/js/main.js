// Global fetch function for API calls
async function fetchAPI(url) {
    const responseElement = document.getElementById('response');
    
    try {
        responseElement.innerHTML = 'Loading...';
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        responseElement.innerHTML = JSON.stringify(data, null, 2);
    } catch (error) {
        responseElement.innerHTML = `Error: ${error.message}`;
    }
}

// Add some animation to the page
document.addEventListener('DOMContentLoaded', () => {
    console.log('Hello Server frontend loaded!');
    
    // Add fade-in animation to container
    const container = document.querySelector('.container');
    if (container) {
        container.style.opacity = '0';
        container.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            container.style.transition = 'all 0.5s ease';
            container.style.opacity = '1';
            container.style.transform = 'translateY(0)';
        }, 100);
    }
});
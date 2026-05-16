/* Dark Mode - Save as: js/darkmode.js */

// Initialize dark mode
const darkModeToggle = document.querySelector('.theme-toggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to 'dark'
const currentTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', currentTheme);

// Update icon based on theme
function updateThemeIcon() {
    const icon = darkModeToggle.querySelector('i');
    const theme = htmlElement.getAttribute('data-theme');
    
    if (theme === 'dark') {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    } else {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
}

updateThemeIcon();

// Toggle theme
function toggleTheme() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    updateThemeIcon();
    
    // Add animation
    document.body.style.opacity = '0.9';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 150);
}

// Add event listener
if (darkModeToggle) {
    darkModeToggle.addEventListener('click', toggleTheme);
}

// Add smooth transitions for theme changes
const style = document.createElement('style');
style.textContent = `
    body {
        transition: background-color 0.3s ease, color 0.3s ease;
    }
`;
document.head.appendChild(style);

// Detect system preference on first visit
if (!localStorage.getItem('theme')) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = prefersDark ? 'dark' : 'light';
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateThemeIcon();
}

console.log('Dark mode system initialized');

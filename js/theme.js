export class ThemeManager {
  constructor() {
    this.themeToggle = document.getElementById('themeToggle');
    
    // Ensure we have a valid theme stored
    const storedTheme = localStorage.getItem('theme');
    this.currentTheme = storedTheme && ['light', 'dark'].includes(storedTheme) 
      ? storedTheme 
      : 'light';
    
    this.init();
  }

  init() {
    // Apply initial theme
    this.applyTheme();
    
    // Setup event listener only if element exists
    if (this.themeToggle) {
      this.themeToggle.addEventListener('click', () => this.toggleTheme());
    } else {
      console.warn('Theme toggle button not found in the DOM');
    }
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', this.currentTheme);
    this.applyTheme();
  }

  applyTheme() {
    document.documentElement.setAttribute('data-theme', this.currentTheme);
  }
}
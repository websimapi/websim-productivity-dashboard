export class DragManager {
  constructor(userManager) {
    this.userManager = userManager;
    this.init();
  }

  init() {
    document.querySelectorAll('.section-header').forEach(header => {
      this.makeDraggable(header.parentElement);
    });

    let resizeObserver = new ResizeObserver(() => {
      this.userManager.saveLayout();
    });

    document.querySelectorAll('.dashboard section').forEach(section => {
      resizeObserver.observe(section);
    });
  }

  makeDraggable(element) {
    const header = element.querySelector('.section-header');
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;

    header.addEventListener('mousedown', (e) => {
      initialX = e.clientX - xOffset;
      initialY = e.clientY - yOffset;
      
      if (e.target === header) {
        isDragging = true;
      }
    });

    document.addEventListener('mousemove', (e) => {
      if (isDragging) {
        e.preventDefault();
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;
        xOffset = currentX;
        yOffset = currentY;

        element.style.transform = 
          `translate(${currentX}px, ${currentY}px)`;
      }
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        
        const rect = element.getBoundingClientRect();
        element.style.transform = '';
        element.style.top = `${rect.top}px`;
        element.style.left = `${rect.left}px`;
        
        this.userManager.saveLayout();
      }
    });
  }
}
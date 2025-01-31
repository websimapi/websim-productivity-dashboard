import interact from 'https://cdn.jsdelivr.net/npm/@interactjs/interactjs/index.js';

export class DragManager {
  constructor(userManager) {
    this.userManager = userManager;
    this.init();
  }

  init() {
    const sections = document.querySelectorAll('.dashboard section');

    interact('.dashboard section')
      .draggable({
        inertia: true,
        modifiers: [
          interact.modifiers.restrictRect({
            restriction: 'parent',
            endOnly: true
          })
        ],
        listeners: {
          move: this.dragMoveListener.bind(this),
          end: () => this.userManager.saveLayout()
        }
      })
      .resizable({
        edges: { left: true, right: true, bottom: true, top: true },
        restrictEdges: {
          outer: 'parent',
          endOnly: true
        },
        restrictSize: {
          min: { width: 300, height: 200 }
        },
        inertia: true,
        listeners: {
          move: this.resizeMoveListener.bind(this),
          end: () => this.userManager.saveLayout()
        }
      });

    // Set initial positions
    sections.forEach(section => {
      if (!section.style.transform) {
        section.style.transform = 'translate(0px, 0px)';
      }
    });
  }

  dragMoveListener(event) {
    const target = event.target;
    const x = (parseFloat(target.getAttribute('data-x')) || 0) + event.dx;
    const y = (parseFloat(target.getAttribute('data-y')) || 0) + event.dy;

    // Keep the element within viewport bounds
    const rect = target.getBoundingClientRect();
    const parentRect = target.parentElement.getBoundingClientRect();
    
    const maxX = parentRect.width - rect.width;
    const maxY = parentRect.height - rect.height;
    
    const boundedX = Math.min(Math.max(0, x), maxX);
    const boundedY = Math.min(Math.max(0, y), maxY);

    target.style.transform = `translate(${boundedX}px, ${boundedY}px)`;
    target.setAttribute('data-x', boundedX);
    target.setAttribute('data-y', boundedY);
  }

  resizeMoveListener(event) {
    const target = event.target;
    let x = (parseFloat(target.getAttribute('data-x')) || 0);
    let y = (parseFloat(target.getAttribute('data-y')) || 0);

    // Update the element's style
    target.style.width = `${event.rect.width}px`;
    target.style.height = `${event.rect.height}px`;

    // Handle edge dragging
    x += event.deltaRect.left;
    y += event.deltaRect.top;

    // Keep within bounds
    const parentRect = target.parentElement.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    
    x = Math.min(Math.max(0, x), parentRect.width - rect.width);
    y = Math.min(Math.max(0, y), parentRect.height - rect.height);

    target.style.transform = `translate(${x}px, ${y}px)`;
    target.setAttribute('data-x', x);
    target.setAttribute('data-y', y);
  }
}
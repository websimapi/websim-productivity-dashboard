import interact from 'https://cdn.jsdelivr.net/npm/@interactjs/interactjs/index.js';

export class DragManager {
  constructor(userManager) {
    this.userManager = userManager;
    this.init();
  }

  init() {
    interact('.dashboard section')
      .draggable({
        inertia: true,
        modifiers: [
          interact.modifiers.restrictRect({
            restriction: 'parent',
            endOnly: true
          })
        ],
        autoScroll: true,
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
  }

  dragMoveListener(event) {
    const target = event.target;
    const rect = target.getBoundingClientRect();
    const parentRect = target.parentElement.getBoundingClientRect();

    // Calculate new position
    let x = (parseFloat(target.getAttribute('data-x')) || 0) + event.dx;
    let y = (parseFloat(target.getAttribute('data-y')) || 0) + event.dy;

    // Ensure the element stays within bounds
    x = Math.min(Math.max(0, x), parentRect.width - rect.width);
    y = Math.min(Math.max(0, y), parentRect.height - rect.height);

    // Update position
    target.style.left = `${x}px`;
    target.style.top = `${y}px`;
    
    target.setAttribute('data-x', x);
    target.setAttribute('data-y', y);
  }

  resizeMoveListener(event) {
    const target = event.target;

    // Update element size
    let width = event.rect.width;
    let height = event.rect.height;

    // Update position if resizing from left/top edges
    let x = (parseFloat(target.getAttribute('data-x')) || 0);
    let y = (parseFloat(target.getAttribute('data-y')) || 0);

    x += event.deltaRect.left;
    y += event.deltaRect.top;

    // Apply the changes
    target.style.width = `${width}px`;
    target.style.height = `${height}px`;
    target.style.left = `${x}px`;
    target.style.top = `${y}px`;

    target.setAttribute('data-x', x);
    target.setAttribute('data-y', y);
  }
}
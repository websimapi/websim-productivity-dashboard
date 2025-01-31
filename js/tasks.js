export class TaskList {
  constructor() {
    this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    this.currentFilter = 'all';
    
    this.taskList = document.querySelector('.task-list');
    this.addTaskBtn = document.querySelector('.add-task');
    this.taskDialog = document.getElementById('taskDialog');
    this.filterButtons = document.querySelectorAll('.task-filters button');
    
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.renderTasks();
  }

  setupEventListeners() {
    this.addTaskBtn.addEventListener('click', () => this.showTaskDialog());
    
    this.taskDialog.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.saveTask();
    });

    this.taskDialog.querySelector('.close-dialog').addEventListener('click', () => {
      this.taskDialog.close();
    });

    this.filterButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        this.currentFilter = e.target.dataset.filter;
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        this.renderTasks();
      });
    });

    this.taskList.addEventListener('click', (e) => {
      const taskElement = e.target.closest('.task');
      if (!taskElement) return;

      if (e.target.classList.contains('delete-task')) {
        this.deleteTask(taskElement.dataset.id);
      } else if (e.target.classList.contains('toggle-task')) {
        this.toggleTask(taskElement.dataset.id);
      }
    });

    // Setup drag and drop
    this.taskList.addEventListener('dragstart', (e) => {
      e.target.classList.add('dragging');
    });

    this.taskList.addEventListener('dragend', (e) => {
      e.target.classList.remove('dragging');
      this.updateTaskOrder();
    });

    this.taskList.addEventListener('dragover', (e) => {
      e.preventDefault();
      const draggable = document.querySelector('.dragging');
      const afterElement = this.getDragAfterElement(e.clientY);
      
      if (afterElement) {
        this.taskList.insertBefore(draggable, afterElement);
      } else {
        this.taskList.appendChild(draggable);
      }
    });
  }

  getDragAfterElement(y) {
    const draggableElements = [...this.taskList.querySelectorAll('.task:not(.dragging)')];
    
    return draggableElements.reduce((closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      
      if (offset < 0 && offset > closest.offset) {
        return { offset, element: child };
      } else {
        return closest;
      }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
  }

  showTaskDialog() {
    this.taskDialog.querySelector('#taskTitle').value = '';
    this.taskDialog.querySelector('#taskDueDate').value = '';
    this.taskDialog.querySelector('#taskPriority').value = 'medium';
    this.taskDialog.showModal();
  }

  saveTask() {
    const title = this.taskDialog.querySelector('#taskTitle').value;
    const dueDate = this.taskDialog.querySelector('#taskDueDate').value;
    const priority = this.taskDialog.querySelector('#taskPriority').value;
    
    const newTask = {
      id: Date.now().toString(),
      title,
      dueDate,
      priority,
      completed: false,
      order: this.tasks.length
    };
    
    this.tasks.push(newTask);
    this.saveTasks();
    this.renderTasks();
    this.taskDialog.close();
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter(task => task.id !== id);
    this.saveTasks();
    this.renderTasks();
  }

  toggleTask(id) {
    const task = this.tasks.find(task => task.id === id);
    if (task) {
      task.completed = !task.completed;
      this.saveTasks();
      this.renderTasks();
    }
  }

  updateTaskOrder() {
    const taskElements = this.taskList.querySelectorAll('.task');
    const newOrder = Array.from(taskElements).map(element => element.dataset.id);
    
    this.tasks.sort((a, b) => {
      return newOrder.indexOf(a.id) - newOrder.indexOf(b.id);
    });
    
    this.saveTasks();
  }

  saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  renderTasks() {
    let filteredTasks = this.tasks;
    
    if (this.currentFilter === 'active') {
      filteredTasks = this.tasks.filter(task => !task.completed);
    } else if (this.currentFilter === 'completed') {
      filteredTasks = this.tasks.filter(task => task.completed);
    }

    this.taskList.innerHTML = filteredTasks.map(task => `
      <div class="task ${task.completed ? 'completed' : ''} priority-${task.priority}"
           data-id="${task.id}"
           draggable="true">
        <input type="checkbox" 
               class="toggle-task" 
               ${task.completed ? 'checked' : ''}>
        <div class="task-content">
          <div class="task-title">${task.title}</div>
          ${task.dueDate ? `<div class="task-due-date">${task.dueDate}</div>` : ''}
        </div>
        <button class="delete-task" aria-label="Delete task">×</button>
      </div>
    `).join('');
  }
}
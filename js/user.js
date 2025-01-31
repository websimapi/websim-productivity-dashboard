export class UserManager {
  constructor() {
    this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    this.users = JSON.parse(localStorage.getItem('users')) || [];
    
    this.init();
  }

  init() {
    this.setupUserMenu();
    this.loadUserData();
    
    // Set default positions if no user exists
    if (!this.currentUser) {
      const defaultLayout = this.getDefaultLayout();
      this.applyLayout(defaultLayout);
    }
  }

  setupUserMenu() {
    const userMenu = document.querySelector('.user-menu');
    const userDropdown = document.querySelector('.user-dropdown');
    
    userMenu.addEventListener('click', () => {
      userDropdown.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (!userMenu.contains(e.target)) {
        userDropdown.classList.remove('active');
      }
    });

    document.getElementById('createUser').addEventListener('click', () => {
      this.showCreateUserDialog();
    });

    document.getElementById('switchUser').addEventListener('click', () => {
      this.showSwitchUserDialog();
    });
  }

  showCreateUserDialog() {
    const dialog = document.getElementById('userDialog');
    dialog.querySelector('form').reset();
    dialog.showModal();

    dialog.querySelector('form').onsubmit = (e) => {
      e.preventDefault();
      const name = dialog.querySelector('#userName').value;
      this.createUser(name);
      dialog.close();
    };
  }

  showSwitchUserDialog() {
    const dialog = document.getElementById('switchUserDialog');
    const userList = dialog.querySelector('.user-list');
    
    userList.innerHTML = this.users.map(user => `
      <button class="switch-user-btn" data-user-id="${user.id}">
        ${user.name}
      </button>
    `).join('');
    
    dialog.showModal();

    userList.addEventListener('click', (e) => {
      const btn = e.target.closest('.switch-user-btn');
      if (btn) {
        this.switchUser(btn.dataset.userId);
        dialog.close();
      }
    });
  }

  createUser(name) {
    const user = {
      id: Date.now().toString(),
      name,
      settings: {
        layout: this.getDefaultLayout()
      }
    };
    
    this.users.push(user);
    this.saveUsers();
    this.switchUser(user.id);
  }

  switchUser(userId) {
    const user = this.users.find(u => u.id === userId);
    if (user) {
      this.currentUser = user;
      localStorage.setItem('currentUser', JSON.stringify(user));
      this.loadUserData();
      window.location.reload();
    }
  }

  saveUsers() {
    localStorage.setItem('users', JSON.stringify(this.users));
  }

  getDefaultLayout() {
    return {
      'clock-section': { top: '1rem', left: '1rem', width: '400px', height: '300px' },
      'calendar-section': { top: '1rem', left: '420px', width: '400px', height: '500px' },
      'tasks-section': { top: '1rem', left: '840px', width: '400px', height: '600px' }
    };
  }

  applyLayout(layout) {
    Object.entries(layout).forEach(([sectionId, position]) => {
      const section = document.querySelector(`.${sectionId}`);
      if (section) {
        Object.entries(position).forEach(([prop, value]) => {
          section.style[prop] = value;
        });
      }
    });
  }

  loadUserData() {
    if (this.currentUser) {
      document.querySelector('.current-user-name').textContent = this.currentUser.name;
      this.applyLayout(this.currentUser.settings.layout);
    }
  }

  saveLayout() {
    if (!this.currentUser) return;

    const layout = {};
    document.querySelectorAll('.dashboard section').forEach(section => {
      const sectionId = Array.from(section.classList).find(c => c.endsWith('-section'));
      if (sectionId) {
        layout[sectionId] = {
          top: section.style.top,
          left: section.style.left,
          width: section.style.width,
          height: section.style.height
        };
      }
    });

    this.currentUser.settings.layout = layout;
    this.saveUsers();
    localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
  }
}
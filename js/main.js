import { Clock } from './clock.js';
import { Calendar } from './calendar.js';
import { TaskList } from './tasks.js';
import { ThemeManager } from './theme.js';
import { UserManager } from './user.js';
import { DragManager } from './drag.js';

document.addEventListener('DOMContentLoaded', () => {
  const userManager = new UserManager();
  const dragManager = new DragManager(userManager);
  const clock = new Clock();
  const calendar = new Calendar();
  const taskList = new TaskList();
  const themeManager = new ThemeManager();
});
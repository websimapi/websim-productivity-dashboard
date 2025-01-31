import { Clock } from './clock.js';
import { Calendar } from './calendar.js';
import { TaskList } from './tasks.js';
import { ThemeManager } from './theme.js';

document.addEventListener('DOMContentLoaded', () => {
  const clock = new Clock();
  const calendar = new Calendar();
  const taskList = new TaskList();
  const themeManager = new ThemeManager();
});
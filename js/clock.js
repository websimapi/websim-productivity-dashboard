export class Clock {
  constructor() {
    this.timeElement = document.querySelector('.clock .time');
    this.dateElement = document.querySelector('.clock .date');
    this.formatToggle = document.querySelector('.format-toggle');
    this.timerDisplay = document.querySelector('.timer-display');
    this.startBtn = document.querySelector('.timer .start');
    this.stopBtn = document.querySelector('.timer .stop');
    this.resetBtn = document.querySelector('.timer .reset');
    
    this.format24h = localStorage.getItem('clockFormat') === '24h';
    this.timerRunning = false;
    this.timerSeconds = 0;
    this.timerInterval = null;

    this.init();
  }

  init() {
    this.updateTime();
    setInterval(() => this.updateTime(), 1000);
    this.setupEventListeners();
  }

  setupEventListeners() {
    this.formatToggle.addEventListener('click', () => {
      this.format24h = !this.format24h;
      localStorage.setItem('clockFormat', this.format24h ? '24h' : '12h');
      this.updateTime();
    });

    this.startBtn.addEventListener('click', () => this.startTimer());
    this.stopBtn.addEventListener('click', () => this.stopTimer());
    this.resetBtn.addEventListener('click', () => this.resetTimer());
  }

  updateTime() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let period = '';

    if (!this.format24h) {
      period = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
    }

    const timeString = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}${period ? ' ' + period : ''}`;
    this.timeElement.textContent = timeString;

    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    this.dateElement.textContent = now.toLocaleDateString(undefined, dateOptions);
  }

  startTimer() {
    if (!this.timerRunning) {
      this.timerRunning = true;
      this.timerInterval = setInterval(() => {
        this.timerSeconds++;
        this.updateTimerDisplay();
      }, 1000);
    }
  }

  stopTimer() {
    if (this.timerRunning) {
      this.timerRunning = false;
      clearInterval(this.timerInterval);
    }
  }

  resetTimer() {
    this.stopTimer();
    this.timerSeconds = 0;
    this.updateTimerDisplay();
  }

  updateTimerDisplay() {
    const hours = Math.floor(this.timerSeconds / 3600);
    const minutes = Math.floor((this.timerSeconds % 3600) / 60);
    const seconds = this.timerSeconds % 60;
    
    this.timerDisplay.textContent = 
      `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
}
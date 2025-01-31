export class Calendar {
  constructor() {
    this.currentDate = new Date();
    this.selectedDate = null;
    this.events = JSON.parse(localStorage.getItem('events')) || {};
    
    this.calendarElement = document.querySelector('.calendar-grid');
    this.monthDisplay = document.querySelector('.current-month');
    this.prevButton = document.querySelector('.prev-month');
    this.nextButton = document.querySelector('.next-month');
    this.eventDialog = document.getElementById('eventDialog');
    
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.renderCalendar();
  }

  setupEventListeners() {
    this.prevButton.addEventListener('click', () => {
      this.currentDate.setMonth(this.currentDate.getMonth() - 1);
      this.renderCalendar();
    });

    this.nextButton.addEventListener('click', () => {
      this.currentDate.setMonth(this.currentDate.getMonth() + 1);
      this.renderCalendar();
    });

    this.calendarElement.addEventListener('click', (e) => {
      if (e.target.classList.contains('day')) {
        this.selectedDate = e.target.dataset.date;
        this.showEventDialog();
      }
    });

    this.eventDialog.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.saveEvent();
    });

    this.eventDialog.querySelector('.close-dialog').addEventListener('click', () => {
      this.eventDialog.close();
    });
  }

  renderCalendar() {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    
    this.monthDisplay.textContent = new Date(year, month).toLocaleString('default', { month: 'long', year: 'numeric' });
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDay = firstDay.getDay();
    const totalDays = lastDay.getDate();

    let weekdaysHTML = '';
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    weekdays.forEach(day => {
      weekdaysHTML += `<div class="weekday">${day}</div>`;
    });
    this.calendarElement.querySelector('.weekdays').innerHTML = weekdaysHTML;

    let daysHTML = '';
    for (let i = 0; i < startingDay; i++) {
      daysHTML += '<div class="day empty"></div>';
    }

    for (let day = 1; day <= totalDays; day++) {
      const date = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isToday = this.isToday(year, month, day);
      const hasEvents = this.events[date]?.length > 0;
      
      daysHTML += `
        <div class="day ${isToday ? 'today' : ''} ${hasEvents ? 'has-events' : ''}" 
             data-date="${date}">
          ${day}
          ${hasEvents ? '<span class="event-indicator"></span>' : ''}
        </div>`;
    }

    this.calendarElement.querySelector('.days').innerHTML = daysHTML;
  }

  isToday(year, month, day) {
    const today = new Date();
    return year === today.getFullYear() && 
           month === today.getMonth() && 
           day === today.getDate();
  }

  showEventDialog() {
    this.eventDialog.querySelector('#eventTitle').value = '';
    this.eventDialog.querySelector('#eventTime').value = '';
    this.eventDialog.showModal();
  }

  saveEvent() {
    const title = this.eventDialog.querySelector('#eventTitle').value;
    const time = this.eventDialog.querySelector('#eventTime').value;
    
    if (!this.events[this.selectedDate]) {
      this.events[this.selectedDate] = [];
    }
    
    this.events[this.selectedDate].push({
      title,
      time,
      id: Date.now()
    });
    
    localStorage.setItem('events', JSON.stringify(this.events));
    this.renderCalendar();
    this.eventDialog.close();
  }
}
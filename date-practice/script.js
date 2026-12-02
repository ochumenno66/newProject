const greeting = document.getElementById('greeting');
const day = document.getElementById('day');
const time = document.getElementById('time');
const newYear = document.getElementById('new-year');

let date = new Date();

let hours = date.getHours();
let minutes = date.getMinutes();
let seconds = date.getSeconds();

const days = [
  'Понедельник',
  'Вторник',
  'Среда',
  'Четверг',
  'Пятница',
  'Суббота',
  'Воскресенье',
];

// Время суток
if (hours >= 6 && hours <= 11) {
  greeting.textContent = 'Доброе утро!';
} else if (hours >= 12 && hours <= 17) {
  greeting.textContent = 'Добрый день!';
} else if (hours >= 18 && hours <= 22) {
  greeting.textContent = 'Добрый вечер!';
} else {
  greeting.textContent = 'Доброй ночи!';
}

// Текущий день
day.textContent = 'Сегодня: ' + days[(date.getDay() + 6) % 7];

// Текущее время
let formatHours;
let formatMinutes;
let formanSeconds;

let period;
if (hours < 12) {
  period = 'AM';
} else {
  period = 'PM';
}

let hours12;
if (hours === 0 || hours === 12) {
  hours12 = 12;
} else {
  hours12 = hours % 12;
}

if (hours12 < 10) {
  formatHours = '0' + hours12;
} else {
  formatHours = hours12;
}

if (minutes < 10) {
  formatMinutes = '0' + minutes;
} else {
  formatMinutes = minutes;
}

if (seconds < 10) {
  formanSeconds = '0' + seconds;
} else {
  formanSeconds = seconds;
}

time.textContent = `Текущее время: ${formatHours}:${formatMinutes}:${formanSeconds} ${period}`;

// Дней до нового года
let newYearDate = new Date(date.getFullYear() + 1, 0, 1);
let newDate = newYearDate.getTime() - date.getTime();
let daysRemaining = Math.floor(newDate / (1000 * 60 * 60 * 24));

const getDaysWord = () => {
  let day;
  if (daysRemaining % 100 >= 11 && daysRemaining % 100 <= 14) {
    day = 'дней';
  } else if (daysRemaining % 10 === 1) {
    day = 'день';
  } else if (daysRemaining % 10 >= 2 && daysRemaining % 10 <= 4) {
    day = 'дня';
  } else {
    day = 'дней';
  }
  return day;
};

newYear.textContent = `До нового года осталось ${daysRemaining} ${getDaysWord()}`;

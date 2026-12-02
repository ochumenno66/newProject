const timer = (deadline) => {
  const timerHours = document.getElementById('timer-hours');
  const timerMinutes = document.getElementById('timer-minutes');
  const timerSeconds = document.getElementById('timer-seconds');

  let idInterval;

  const getTimeRemaining = () => {
    let dateStop = new Date(deadline).getTime();
    let dateNow = new Date().getTime();
    let timeRemaining = Math.max(0, (dateStop - dateNow) / 1000);

    let hours = Math.floor(timeRemaining / 60 / 60);
    let minutes = Math.floor((timeRemaining / 60) % 60);
    let seconds = Math.floor(timeRemaining % 60);

    return {
      timeRemaining,
      hours,
      minutes,
      seconds,
    };
  };

  const updateClock = () => {
    //console.log('updateClock вызвана');
    let getTime = getTimeRemaining();

    if (getTime.hours < 10) {
      timerHours.textContent = '0' + getTime.hours;
    } else {
      timerHours.textContent = getTime.hours;
    }

    if (getTime.minutes < 10) {
      timerMinutes.textContent = '0' + getTime.minutes;
    } else {
      timerMinutes.textContent = getTime.minutes;
    }

    if (getTime.seconds < 10) {
      timerSeconds.textContent = '0' + getTime.seconds;
    } else {
      timerSeconds.textContent = getTime.seconds;
    }

    if (getTime.timeRemaining <= 0) {
      clearInterval(idInterval);
    }
  };

  idInterval = setInterval(updateClock, 1000);
  updateClock();
};

export default timer;

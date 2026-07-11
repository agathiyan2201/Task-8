// Digital Clock

function showClock() {
  let currentTime = new Date();

  console.clear();
  console.log(currentTime.toLocaleTimeString());
}

setInterval(showClock, 1000);
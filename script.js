function updateTime() {
  const timeElement = document.getElementById("current-time");
  timeElement.textContent = Date.now();
}

// Update once at load
updateTime();

// Optional: update every second
setInterval(updateTime, 1000);

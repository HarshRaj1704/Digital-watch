function showTime() {
  const now = new Date();

  let h = now.getHours();
  let m = now.getMinutes();
  let s = now.getSeconds();

  // simple if-else (NO ternary)
  if (h < 10) {
    h = "0" + h;
  }
  if (m < 10) {
    m = "0" + m;
  }
  if (s < 10) {
    s = "0" + s;
  }

  document.getElementById("time").textContent = h + ":" + m + ":" + s;
}

// har 1 second me update
setInterval(showTime, 1000);
showTime();

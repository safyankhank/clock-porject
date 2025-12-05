let hh = document.getElementById("hr");
let min = document.getElementById("mn");
let sec = document.getElementById("sc");

function dispalyTime() {
  let date = new Date();

  let hour = date.getHours();
  let mint = date.getMinutes();
  let secon = date.getSeconds();

  let hrotation = 30 * hour + mint / 2;
  let mrotation = 6 * mint;
  let snotation = 6 * secon;

  hh.style.transform = `rotate(${hrotation}deg)`;
  min.style.transform = `rotate(${mrotation}deg)`;
  sec.style.transform = `rotate(${snotation}deg)`;
}

setInterval(dispalyTime, 1000);

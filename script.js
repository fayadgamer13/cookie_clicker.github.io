let cookies = 0;
let cursors = 0;
let cursorCost = 10;

const cookieCountEl = document.getElementById("cookieCount");
const cookieButton = document.getElementById("cookieButton");
const buyCursorBtn = document.getElementById("buyCursor");
const cursorCostEl = document.getElementById("cursorCost");
const clickSound = document.getElementById("clickSound");

cookieButton.addEventListener("click", () => {
  cookies++;
  cookieCountEl.textContent = cookies;
  clickSound.currentTime = 0;
  clickSound.play();
});

buyCursorBtn.addEventListener("click", () => {
  if (cookies >= cursorCost) {
    cookies -= cursorCost;
    cursors++;
    cursorCost = Math.floor(cursorCost * 1.5);
    cursorCostEl.textContent = cursorCost;
    cookieCountEl.textContent = cookies;
  }
});

setInterval(() => {
  cookies += cursors;
  cookieCountEl.textContent = cookies;
}, 1000);
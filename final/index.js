const panel = document.querySelector(".panel");
const items = document.querySelectorAll(".item");
const phoneDisplay = document.querySelector(".phone-display");
const digitSpots = document.querySelectorAll(".digit");

let nextSlot = 0;

for (let i = 0; i < digitSpots.length; i++) {
  digitSpots[i].textContent = "";
}
phoneDisplay.classList.add("show");

function getSizeClass(item) {
  for (let i = 1; i <= 5; i++) {
    if (item.classList.contains("s" + i)) {
      return "s" + i;
    }
  }
}

const spots = [];
for (let i = 0; i < items.length; i++) {
  const item = items[i];
  spots.push({
    dx: item.style.getPropertyValue("--dx"),
    dy: item.style.getPropertyValue("--dy"),
    px: item.style.getPropertyValue("--px"),
    py: item.style.getPropertyValue("--py"),
    size: getSizeClass(item)
  });
}

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = list[i];
    list[i] = list[j];
    list[j] = temp;
  }
}

panel.addEventListener("click", function (event) {
  const clicked = event.target
  const text = clicked.textContent;

    if (clicked.classList.contains("item") && text >= "0" && text <= "9" && nextSlot < digitSpots.length) {
    digitSpots[nextSlot].textContent = text;
    nextSlot++;
  }
  
  const shuffled = spots.slice();
  shuffle(shuffled);

  for (let i = 
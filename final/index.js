const enterBtn = document.querySelector(".enter-btn");
const startPage = document.querySelector(".start-page");

enterBtn.addEventListener("click", function () {
  startPage.classList.add("hide");
});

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

  for (let i = 0; i < items.length; i++) {
    const item = items[i];

    const n = Math.floor(Math.random() * 5) + 1;
    item.classList.remove("c1", "c2", "c3", "c4", "c5");
    item.classList.add("c" + n);

    const spot = shuffled[i];
    item.style.setProperty("--dx", spot.dx);
    item.style.setProperty("--dy", spot.dy);
    item.style.setProperty("--px", spot.px);
    item.style.setProperty("--py", spot.py);

    item.classList.remove("s1", "s2", "s3", "s4", "s5");
    item.classList.add(spot.size);
  }
});

const submitBtn = document.querySelector(".submit-btn");
const endPage = document.querySelector(".end-page");
const finalNumber = document.getElementById("final-number");

submitBtn.addEventListener("click", function () {
  if (nextSlot === digitSpots.length) {
    let numberText = "";

    for (let i = 0; i < digitSpots.length; i++) {
      numberText = numberText + digitSpots[i].textContent;
      if (i === 2 || i === 5) {
        numberText = numberText + "-";
      }
    }
    
    finalNumber.textContent = numberText;
    endPage.classList.add("open");
  }
});

const replayBtn = document.querySelector(".replay-btn");

replayBtn.addEventListener("click", function () {
  location.reload();
});

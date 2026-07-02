// ==========================================
//          LẤY CÁC THÀNH PHẦN
// ==========================================

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");
const page4 = document.getElementById("page4");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const nextBtn = document.getElementById("nextBtn");

const dateInput = document.getElementById("dateInput");
const timeInput = document.getElementById("timeInput");

const hearts = document.querySelector(".hearts");

// ==========================================
//          DỮ LIỆU
// ==========================================

let selectedFoods = [];

// ==========================================
//      HÀM CHUYỂN TRANG
// ==========================================

function showPage(page) {
  document.querySelectorAll(".page").forEach((p) => {
    p.classList.remove("active");
  });

  page.classList.add("active");
}

// ==========================================
//      NÚT NO CHẠY TRỐN
// ==========================================

function moveNoButton() {
  const card = document.querySelector(".welcome-card");

  const cardRect = card.getBoundingClientRect();

  const btnWidth = noBtn.offsetWidth;
  const btnHeight = noBtn.offsetHeight;

  const maxX = cardRect.width - btnWidth - 30;
  const maxY = cardRect.height - btnHeight - 30;

  const randomX = Math.random() * maxX - maxX / 2;
  const randomY = Math.random() * maxY - 20;

  noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

noBtn.addEventListener("mouseenter", moveNoButton);

// Nếu người dùng cố dí chuột theo

document.addEventListener("mousemove", (e) => {
  const rect = noBtn.getBoundingClientRect();

  const distance = Math.sqrt(
    Math.pow(e.clientX - (rect.left + rect.width / 2), 2) +
      Math.pow(e.clientY - (rect.top + rect.height / 2), 2),
  );

  if (distance < 80) {
    moveNoButton();
  }
});

// ==========================================
//      YES -> PAGE 2
// ==========================================

yesBtn.addEventListener("click", () => {
  showPage(page2);
});

// ==========================================
//      PAGE2 -> PAGE3
// ==========================================

nextBtn.addEventListener("click", () => {
  if (dateInput.value == "") {
    alert("Please pick a date ❤️");

    return;
  }

  if (timeInput.value == "") {
    alert("Please select a time ❤️");

    return;
  }

  showPage(page3);
});

// ==========================================
//          TIM BAY
// ==========================================

function createHeart() {
  const heart = document.createElement("div");

  heart.className = "heart";

  heart.innerHTML = "❤";

  heart.style.left = Math.random() * 100 + "vw";

  heart.style.fontSize = 12 + Math.random() * 20 + "px";

  heart.style.animationDuration = 4 + Math.random() * 4 + "s";

  hearts.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8000);
}

// cứ 400ms tạo 1 trái tim

setInterval(createHeart, 400);

// ==========================================
//      CHỌN NGÀY TỪ HÔM NAY TRỞ ĐI
// ==========================================

const today = new Date();

const yyyy = today.getFullYear();

const mm = String(today.getMonth() + 1).padStart(2, "0");

const dd = String(today.getDate()).padStart(2, "0");

dateInput.min = `${yyyy}-${mm}-${dd}`;

// ==========================================
//      HIỆU ỨNG NHẤN NÚT
// ==========================================

document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("mousedown", () => {
    btn.style.transform = "scale(.95)";
  });

  btn.addEventListener("mouseup", () => {
    btn.style.transform = "";
  });
});

// ==========================================
//      PRELOAD
// ==========================================

window.onload = () => {
  showPage(page1);
};
// ==========================================
//          FOOD SELECTION
// ==========================================

const foodItems = document.querySelectorAll(".food-item");
const finishBtn = document.getElementById("finishBtn");

const summaryDate = document.getElementById("summaryDate");
const summaryTime = document.getElementById("summaryTime");
const summaryFood = document.getElementById("summaryFood");

const letterCard =
  document.getElementById("letterCard") ||
  document.querySelector(".letter-card");

foodItems.forEach((item) => {
  item.addEventListener("click", () => {
    item.classList.toggle("selected");

    const food = item.dataset.food;

    if (item.classList.contains("selected")) {
      if (!selectedFoods.includes(food)) {
        selectedFoods.push(food);
      }
    } else {
      selectedFoods = selectedFoods.filter((f) => f !== food);
    }
  });
});

// ==========================================
//      FORMAT DATE
// ==========================================

function formatDate(dateString) {
  const date = new Date(dateString);

  const day = String(date.getDate()).padStart(2, "0");

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}

// ==========================================
//      FINISH BUTTON
// ==========================================

finishBtn.addEventListener("click", () => {
  if (selectedFoods.length === 0) {
    alert("Choose at least one food ❤️");
    return;
  }

  summaryDate.textContent = formatDate(dateInput.value);
  summaryTime.textContent = timeInput.value;

  summaryFood.innerHTML = "";

  selectedFoods.forEach((food) => {
    const li = document.createElement("li");
    li.textContent = "🍽️ " + food;
    summaryFood.appendChild(li);
  });

  showPage(page4);

  setTimeout(() => {
    page4.classList.add("active");
  }, 50);
});

// ==========================================
//      LETTER ANIMATION
// ==========================================

function letterAnimation() {
  if (!letterCard) return;

  setTimeout(() => {
    letterCard.style.display = "block";
    letterCard.style.opacity = "1";
    letterCard.style.transform = "translateY(0) scale(1)";
    letterCard.style.transition = ".8s";

    typeMessage();
  }, 200);
}

// ==========================================
//      TYPE WRITER EFFECT
// ==========================================

const finalMessage = `

I can't wait to spend this wonderful evening with you.

Thank you for always making my days brighter.

See you soon, my love ❤️

`;

const loveMessage = document.querySelector(".love-message");

function typeMessage() {
  loveMessage.innerHTML = "";

  let i = 0;

  const typing = setInterval(() => {
    loveMessage.innerHTML += finalMessage.charAt(i);

    i++;

    if (i >= finalMessage.length) {
      clearInterval(typing);
    }
  }, 35);
}

// ==========================================
//      MORE HEARTS ON LAST PAGE
// ==========================================

function celebration() {
  for (let i = 0; i < 25; i++) {
    setTimeout(() => {
      createHeart();
    }, i * 120);
  }
}

finishBtn.addEventListener("click", celebration);

// ==========================================
//      DOUBLE CLICK EFFECT
// ==========================================

foodItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    item.style.transform = "translateY(-6px)";
  });

  item.addEventListener("mouseleave", () => {
    if (!item.classList.contains("selected")) {
      item.style.transform = "";
    }
  });
});

// ==========================================
//      ENTER KEY
// ==========================================

document.addEventListener("keydown", (e) => {
  if (page2.classList.contains("active")) {
    if (e.key === "Enter") {
      nextBtn.click();
    }
  }
});

// ==========================================
//      THE END ❤️
// ==========================================

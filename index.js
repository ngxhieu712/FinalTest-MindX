const numbers = [
  { number: 1, bgColor: "bg-cyan-100", textColor: "text-cyan-500" },
  { number: 2, bgColor: "bg-red-100", textColor: "text-red-500" },
  { number: 3, bgColor: "bg-blue-100", textColor: "text-blue-500" },
  { number: 4, bgColor: "bg-purple-100", textColor: "text-purple-500" },
  { number: 5, bgColor: "bg-lime-100", textColor: "text-lime-500" },
  { number: 6, bgColor: "bg-yellow-100", textColor: "text-yellow-500" },
  { number: 7, bgColor: "bg-pink-100", textColor: "text-pink-500" },
  { number: 8, bgColor: "bg-indigo-100", textColor: "text-indigo-500" },
  { number: 9, bgColor: "bg-gray-100", textColor: "text-gray-500" },
  { number: 10, bgColor: "bg-emerald-100", textColor: "text-emerald-500" },
  { number: 11, bgColor: "bg-amber-100", textColor: "text-amber-500" },
  { number: "", bgColor: "bg-black-500", textColor: "black" },
];

//random mảng
// let shuffled = [
//   { number: 1, bgColor: "bg-cyan-100", textColor: "text-cyan-500" },
//   { number: 2, bgColor: "bg-red-100", textColor: "text-red-500" },
//   { number: 3, bgColor: "bg-blue-100", textColor: "text-blue-500" },
//   { number: 4, bgColor: "bg-purple-100", textColor: "text-purple-500" },
//   { number: 5, bgColor: "bg-lime-100", textColor: "text-lime-500" },
//   { number: 6, bgColor: "bg-yellow-100", textColor: "text-yellow-500" },
//   { number: 7, bgColor: "bg-pink-100", textColor: "text-pink-500" },
//   { number: 8, bgColor: "bg-indigo-100", textColor: "text-indigo-500" },
//   { number: 9, bgColor: "bg-gray-100", textColor: "text-gray-500" },
//   { number: 10, bgColor: "bg-emerald-100", textColor: "text-emerald-500" },
//   { number: 11, bgColor: "bg-amber-100", textColor: "text-amber-500" },
//   { number: "", bgColor: "bg-black-500", textColor: "black" },
// ];

let shuffled = [
  { number: 1, bgColor: "bg-cyan-100", textColor: "text-cyan-500" },
  { number: 2, bgColor: "bg-red-100", textColor: "text-red-500" },
  { number: 3, bgColor: "bg-blue-100", textColor: "text-blue-500" },
  { number: 4, bgColor: "bg-purple-100", textColor: "text-purple-500" },
  { number: 5, bgColor: "bg-lime-100", textColor: "text-lime-500" },
  { number: 6, bgColor: "bg-yellow-100", textColor: "text-yellow-500" },
  { number: 7, bgColor: "bg-pink-100", textColor: "text-pink-500" },
  { number: 8, bgColor: "bg-indigo-100", textColor: "text-indigo-500" },
  { number: 9, bgColor: "bg-gray-100", textColor: "text-gray-500" },
  { number: 10, bgColor: "bg-emerald-100", textColor: "text-emerald-500" },
  { number: "", bgColor: "bg-black-500", textColor: "black" },
  { number: 11, bgColor: "bg-amber-100", textColor: "text-amber-500" },
];

//tạo mảng lưu thông tin các round
let save = [];
let order = 0;

function shuffle() {
  for (let i = 0; i < numbers.length; i++) {
    const random = Math.floor(Math.random() * (numbers.length - 1));
    const temp = shuffled[i];
    shuffled[i] = shuffled[random];
    shuffled[random] = temp;
  }
}
for (let i = 0; i < numbers.length;i++){
    shuffle();
}
// gọi 100 lần
// console.log(shuffled);

//tạo thông tin các round
function makeRoundInfo(move) {
  return `<tr class = "round">
                <th><p>${move.order}</p></th>
                <th><p>${move.move}</p></th>
                <th><p>${move.time}</p></th>
            </tr>`;
}
//tạo các ô vuông
function makeSquare(num) {
  return `<div class = "square ${num.bgColor}"><p class = "${num.textColor}">${num.number}</p></div>`;
}

//tạo UI ban đầu trước khi nhấn play
function renderInit() {
  const grid = document.querySelector(".grid");
  grid.innerHTML = numbers.map((num) => makeSquare(num)).join(" ");
}

//tạo UI sau khi play
function renderShuffled() {
  const grid = document.querySelector(".grid");
  grid.innerHTML = shuffled.map((num) => makeSquare(num)).join("");
}

function renderTimer(time) {
  const min = Math.floor(time / 60);
  const sec = time - min * 60;
  return String(min).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
}

renderInit();

//Tìm chỉ số ô đen sau khi shuffle  blackId
let blackId = null;
for (let i = 0; i < numbers.length; i++) {
  if (shuffled[i].number === "") {
    blackId = i;
    break;
  }
}
console.log(blackId);

//đối chỗ ô đen với goal
function switchBlack(goal) {
  let temp = shuffled[blackId];
  shuffled[blackId] = shuffled[goal];
  shuffled[goal] = temp;
}

notice = document.getElementById("notice");

// Start game và end game
let game = "";
const btn = document.getElementById("button");

let timer = null;
let clock = document.getElementById("clock");
let time = 0;

btn.addEventListener("click", () => {
  if (game == "playing") {
    clearInterval(timer);
    btn.innerHTML = `Bắt đầu`;
    game = "";
    move = 0;
    renderInit();
    notice.innerHTML = `Game reset`;
    timer = null;
    clock.innerHTML = "00:00";
  } else {
    time = 0;
    timer = setInterval(() => {
      time++;
      clock.innerHTML = renderTimer(time);
    }, 1000);
    //timer chạy
    btn.innerHTML = `Kết thúc`;
    notice.innerHTML = ``;
    game = "playing";
    renderShuffled();
  }
});

//thay đổi vị trí các ô với ô đen đủ điều kiện về biên. cập nhật vị trí ô đen blackId sau khi đổi
let move = 0;
//count move
document.addEventListener("keydown", (e) => {
  if (game == "") {
    return;
  }
  move++;
  if (e.key === "ArrowDown" || e.key ==="s") {
    if (blackId < 8) {
      switchBlack(blackId + 4);
      blackId = blackId + 4;
      //console.log(blackId);
    }
  } else if (e.key === "ArrowUp" || e.key ==="w") {
    if (blackId > 3) {
      switchBlack(blackId - 4);
      blackId = blackId - 4;
      //console.log(blackId);
    }
  } else if (e.key === "ArrowLeft" || e.key === "a") {
    if (blackId % 4 != 0) {
      switchBlack(blackId - 1);
      blackId = blackId - 1;
      //console.log(blackId);
    }
  } else if (e.key === "ArrowRight" || e.key ==="d") {
    if (blackId % 4 != 3) {
      switchBlack(blackId + 1);
      blackId = blackId + 1;
      //console.log(blackId);
    }
  }
  renderShuffled();

  let checkwin = true;
  for (let i = 0; i < numbers.length; i++) {
    if (shuffled[i].number != numbers[i].number) {
      checkwin = false;
      break;
    }
  }
  console.log(checkwin);
  console.log(shuffled);

  if (checkwin == true) {
    notice.innerHTML = `You Win!`;
    order++;
    save.push({ order: order, move: move, time: time });
    game = "";
    clearInterval(timer);
    timer = null;
    move = 0;
    console.log(save);
    const rounds = document.getElementById("rounds");
    rounds.innerHTML = `${save.map((move) => makeRoundInfo(move)).join(" ")}`;
    renderInit();
  }
});




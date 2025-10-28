let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#newgame-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");

let turnO = true;
let moveCount = 0;

let playerO, playerX;

// ✅ Ask player names after page fully loads
window.addEventListener("load", () => {
  playerO = prompt("Enter Player O name: ");
  playerX = prompt("Enter Player X name: ");

  if (!playerO) playerO = "Player O";
  if (!playerX) playerX = "Player X";
});

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [6, 7, 8],
  [0, 4, 8],
  [2, 5, 8],
  [3, 4, 5],
  [1, 4, 7],
  [2, 4, 6],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    moveCount++;

    checkWinner();
  });
});

const disableBoxes = () => {
  boxes.forEach((box) => (box.disabled = true));
};

const enableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = false;
    box.innerText = "";
  });
  moveCount = 0;
};

// ✅ Show Winner popup
const showWinner = (winnerSymbol) => {
  const winnerName = winnerSymbol === "O" ? playerO : playerX;
  msg.innerText = `🎉 Congratulations! Winner is ${winnerName}`;
  msgContainer.classList.remove("hide", "draw");
  msgContainer.classList.add("win");
  disableBoxes();
};

// ✅ Show Draw popup
const showDraw = () => {
  msg.innerText = "😐 It's a Draw!";
  msgContainer.classList.remove("hide", "win");
  msgContainer.classList.add("draw");
  disableBoxes();
};

// ✅ Check winner or draw
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 && pos2 && pos3) {
      if (pos1 === pos2 && pos2 === pos3) {
        showWinner(pos1);
        return;
      }
    }
  }

  // If all 9 boxes filled and no winner → Draw
  if (moveCount === 9) {
    showDraw();
  }
};

// ✅ Reset Game
const resetGame = () => {
  turnO = true;
  enableBoxes();
  msgContainer.classList.add("hide");
};

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);

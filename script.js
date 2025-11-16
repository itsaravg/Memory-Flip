const gameContainer = document.querySelector(".game-container");
const winMessage = document.getElementById("win-message");

const images = [
  "image1.png",
  "image2.png",
  "image3.png",
  "image4.png",
  "image5.png",
  "image6.png",
  "image7.png",
  "image8.png",
];

let cards = [...images, ...images]; // duplicate for pairs
cards.sort(() => Math.random() - 0.5);

let flippedCards = [];
let matchedCount = 0;

// Sounds
const flipSound = new Audio("sound1.mp3");
const matchSound = new Audio("sound2.mp3");
const wrongSound = new Audio("sound3.mp3");
const winSound = new Audio("sound4.mp3");

// Create cards
cards.forEach((src) => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${src}" class="front">
    <img src="back.png" class="back">
  `;

  card.addEventListener("click", () => flipCard(card, src));
  gameContainer.appendChild(card);
});

function flipCard(card, src) {
  if (flippedCards.length < 2 && !card.classList.contains("flip")) {
    card.classList.add("flip");
    flipSound.play();
    flippedCards.push({ card, src });

    if (flippedCards.length === 2) {
      checkMatch();
    }
  }
}

function checkMatch() {
  const [first, second] = flippedCards;

  if (first.src === second.src) {
    matchSound.play();
    matchedCount += 1;
    flippedCards = [];

    if (matchedCount === images.length) {
      setTimeout(() => {
        winSound.play();
        winMessage.classList.remove("hidden");
      }, 600);
    }
  } else {
    wrongSound.play();
    setTimeout(() => {
      first.card.classList.remove("flip");
      second.card.classList.remove("flip");
      flippedCards = [];
    }, 800);
  }
}

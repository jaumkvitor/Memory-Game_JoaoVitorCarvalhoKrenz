// scripts.js
const cards = document.querySelectorAll('.memory-card');

let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;

function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.classList.add('flip');

  if (!hasFlippedCard) {
      // First Click
     hasFlippedCard = true;
     firstCard = this;

     return;
  }  

  hasFlippedCard = false;
  secondCard = this;

  CheckForMatch();
}

function CheckForMatch() {
  let isMatch = firstCard.dataset.framework === 
      secondCard.dataset.framework;

  isMatch ? DisableCards() : unflipCards();
}

function DisableCards() {
  firstCard.removeEventListener('click', flipCard);
  secondCard.removeEventListener('click', flipCard);
  
  firstCard.classList.add('match');
  secondCard.classList.add('match');

  resetBoard();
}

function unflipCards() {
  lockBoard = true;
  
   setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');

        resetBoard();
    }, 1500);
}

function resetBoard() {
  [hasFlippedCard, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}

(function shuffle() {
  cards.forEach( card => {
    let randomPos = Math.floor(Math.random() * 12);
    card.style.order = randomPos;
  });
})();

cards.forEach(card => card.addEventListener('click', flipCard));
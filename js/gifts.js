import giftsJSON from './gifts.json' with { type: "json" };
import {createGiftCard} from './cards-conctruct.js';

const MIN = 0;
const MAX = 35;
const cardsContainer = document.querySelector('.bestGifts__container');

function choiseFourRandomCards(data, min, max) {
  let check = [];
  const randomCardsArr = [];
  for (let i = 0; i < 4; i++) {
    do {
      let num =  (Math.floor(Math.random() * (max - min + 1)) + min);
      check = randomCardsArr.includes(data[num]);
      if(!check){
        randomCardsArr.push(data[num]);
      }
    }
    while(check);
  }

  return randomCardsArr;
}

function fillGiftsContainer(container) {
  container.textContent = '';
  const randomGiftsArr = choiseFourRandomCards(giftsJSON, MIN, MAX);

  randomGiftsArr.forEach((card) => {
    const cardComponent = createGiftCard(card);
    container.append(cardComponent);
  });
}

document.addEventListener('DOMContentLoaded', fillGiftsContainer(cardsContainer));

export {giftsJSON, fillGiftsContainer};
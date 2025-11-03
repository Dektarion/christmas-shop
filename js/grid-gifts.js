import giftsJSON from './gifts.json' with { type: "json" };
import {createGiftCard} from './cards-conctruct.js';

const MIN = 0;
const MAX = 35;
const gridContainer = document.querySelector('.gift__cards-container');
const tabsContainer = document.querySelector('.gift__tabs');

function dealRandomCards(data, min, max) {
  let check = [];
  const randomCardsArr = [];
  for (let i = 0; i < 36; i++) {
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

function fillGridGiftsContainer(container, data) {
  container.textContent = '';
  const randomGiftsArr = dealRandomCards(data, MIN, MAX);

  randomGiftsArr.forEach((card) => {
    const cardComponent = createGiftCard(card);
    container.append(cardComponent);
  });
}

function filterData(data, category) {
  return data.filter((elem) => elem.category === category);
}

function changeGiftCategory(elem, container) {
  document.querySelectorAll('.gift__tabs-item').forEach((item) => {
    item.classList.remove('gift__tabs-item_active')
    item.disabled = false;
  })

  elem.classList.add('gift__tabs-item_active');
  elem.disabled = true;

  const filterArr = filterData(giftsJSON, elem.textContent);

  if (!(elem.textContent === 'All')) {
    container.textContent = '';
    filterArr.forEach((card) => {
      const cardComponent = createGiftCard(card);
      container.append(cardComponent);
    });
  } else {
    fillGridGiftsContainer(container, giftsJSON);
  }
};

document.addEventListener('DOMContentLoaded', fillGridGiftsContainer(gridContainer, giftsJSON));

tabsContainer.addEventListener('click', (elem) => {
  if (!elem.target.classList.contains('gift__tabs')) {
    changeGiftCategory(elem.target, gridContainer)
  };
});


export {fillGridGiftsContainer};
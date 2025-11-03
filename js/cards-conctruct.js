import giftsJSON from './gifts.json' with { type: "json" };
import {toggleModal} from './modal.js';

const cssClasses = {
  CARD: 'gift__card',
  CARD_IMG: 'gift__img',
  CARD_FOOTER: 'gift__footer',
  CARD_TEXT: 'gift__h4',
  CARD_TITLE: 'gift__h3',
}

const imgSrc = '../../assets/img/gifts/gift-for-';

function textSnowContentWrite(elem) {
  const pointArr = [elem.superpowers.live, elem.superpowers.create, elem.superpowers.love, elem.superpowers.dream];
  document.querySelectorAll('.superpowers__points').forEach((point, index) => {
    point.textContent = pointArr[index];
  });

  const snowArr = [+elem.superpowers.live[1], +elem.superpowers.create[1], +elem.superpowers.love[1], +elem.superpowers.dream[1]];
  document.querySelectorAll('.superpowers__snow_opacity').forEach((elem) => {
    elem.classList.remove('superpowers__snow_opacity-red');
  });
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < snowArr[i]; j++) {
      document.querySelectorAll('.superpowers__snow')[i].children[j].classList.add('superpowers__snow_opacity-red');
    }
  }
};

function createGiftCard(elem) {
  const card = document.createElement('div');
  card.classList.add(cssClasses.CARD);

  const cardImg = document.createElement('img');
  cardImg.classList.add(cssClasses.CARD_IMG);
  cardImg.src = `${imgSrc}${elem.category.slice(4).toLowerCase()}.png`;
  cardImg.alt = `for${imgSrc}${elem.category.slice(4)}`;

  const cardTextContainer = document.createElement('div');
  cardTextContainer.classList.add(cssClasses.CARD_FOOTER);

  const cardCategory = document.createElement('h4');
  cardCategory.classList.add(cssClasses.CARD_TEXT);
  cardCategory.textContent = elem.category;
  cardCategory.dataset.for = `${elem.category.slice(4).toLowerCase()}`;

  const cardTitle = document.createElement('h3');
  cardTitle.classList.add(cssClasses.CARD_TITLE);
  cardTitle.textContent = elem.name;

  cardTextContainer.append(cardCategory, cardTitle);
  card.append(cardImg, cardTextContainer);

  card.addEventListener('click', () => {
    document.querySelector('.modal__gift-img').src = `${imgSrc}${elem.category.slice(4).toLowerCase()}.png`;
    document.querySelector('.modal__gift-img').alt = `for${imgSrc}${elem.category.slice(4)}`;
    document.querySelector('.modal__gift-category').textContent = elem.category;
    document.querySelector('.modal__gift-category').dataset.for = `${elem.category.slice(4).toLowerCase()}`;
    document.querySelector('.modal__gift-title').textContent = elem.name;
    document.querySelector('.modal__gift-text').textContent = elem.description;
    textSnowContentWrite(elem);
    toggleModal();
  })

  return card;
}

export {createGiftCard};
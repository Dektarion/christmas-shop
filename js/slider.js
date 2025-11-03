const sliderSection = document.querySelector('.slider'),
      sliderRow = document.querySelector('.row'),
      sliderBtnContainer = document.querySelector('.slider__btn-container'),
      leftSliderBtn = document.querySelectorAll('.slider__btn')[0],
      rightSliderBtn = document.querySelectorAll('.slider__btn')[1];

const sliderWRowidth = 1993;
let clickBtnCounter = 0;

// Размер видимой области секции в px
function measureSectionWidth(section) {
  return section.offsetWidth;
}

// Расчет сдвига в пикселях
function calculateMargin(offsetWidth, sliderWRowWidth) {
  const margin = offsetWidth > 768 ? (sliderWRowWidth + 82 - offsetWidth) / 3 + 82 / 3
                                    : (sliderWRowWidth + 8 - offsetWidth) / 6 + 8 / 6;
  return margin;
}

// Сдвиг слайдера
function changeBlock(margin = 0, counter, section) {
  section.style.marginLeft = -margin * counter + 'px';
};

// Изменение стилей кнопок
function btnStyleChange(counter) {
  if (counter) {
    leftSliderBtn.disabled = false;
    if (measureSectionWidth(sliderSection) > 768 && counter === 3
    || measureSectionWidth(sliderSection) <= 768 && counter === 6) {
      rightSliderBtn.disabled = true;
    } else {
      rightSliderBtn.disabled = false;
    };
  } else {
    rightSliderBtn.disabled = false;
    leftSliderBtn.disabled = true;
  };
};

// Слушатель
sliderBtnContainer.addEventListener('click', (event) => {
  if (event.target === rightSliderBtn || event.target === rightSliderBtn.firstElementChild || event.target === rightSliderBtn.firstElementChild.firstElementChild) {
    clickBtnCounter++;
    changeBlock(calculateMargin(measureSectionWidth(sliderSection), sliderWRowidth), clickBtnCounter, sliderRow);
    btnStyleChange(clickBtnCounter);
  };

  if (event.target === leftSliderBtn || event.target === leftSliderBtn.firstElementChild || event.target === leftSliderBtn.firstElementChild.firstElementChild) {
    clickBtnCounter--;
    changeBlock(calculateMargin(measureSectionWidth(sliderSection), sliderWRowidth), clickBtnCounter, sliderRow);
    btnStyleChange(clickBtnCounter);
  }
});

window.addEventListener('resize', () => {
  clickBtnCounter = 0;
  changeBlock(0, clickBtnCounter, sliderRow);
  rightSliderBtn.disabled = false;
  leftSliderBtn.disabled = true;
});

// Exports
export {sliderBtnContainer};
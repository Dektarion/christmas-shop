const modalFade = document.querySelector('.modal');
const modalCard = document.querySelector('.modal__gift-card');
const modalClose = document.querySelector('.modal__cross-container');

function toggleModal() {
  modalFade.classList.toggle('modal_hidden');
  modalCard.classList.toggle('modal__gift-card_open');
  document.querySelector('.body').classList.toggle('body_hidden-scroll');
};

modalFade.addEventListener('click', (event) => {
  if (event.target.classList.contains('modal') || event.target === modalClose || event.target.classList.contains('modal__cross-line')) {
    toggleModal();
  }
});

export {toggleModal};
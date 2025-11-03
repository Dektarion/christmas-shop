const mobileMenuIcon = document.querySelector('.hamburger');
const navMenu = document.querySelector('.header__nav-container');

const toggleMobileMenu = () => {
  mobileMenuIcon.classList.toggle('open');
  navMenu.classList.toggle('open');
  document.querySelector('.body').classList.toggle('body_hidden-scroll');
};

window.addEventListener('click', (event) => {
  if (event.target === mobileMenuIcon || event.target.classList.contains('hamburger__line')) {
    window.scrollTo({top: 0});
    toggleMobileMenu();
  } else if (navMenu.classList.contains('open') && event.target !== navMenu) {
    toggleMobileMenu();
  }
});

export {toggleMobileMenu};
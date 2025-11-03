const scrollUP = document.querySelector('.scrollup');

document.addEventListener('scroll', () => {
  if (scrollY >= 300) {
    scrollUP.classList.add('scrollup_show');
  } else if (scrollY < 300) {
    scrollUP.classList.remove('scrollup_show');
  }
});

scrollUP.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

export {scrollUP};
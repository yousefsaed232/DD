new Swiper(".entities-swiper", {
  loop: true,
  spaceBetween: 25,
  grabCursor: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: {
      slidesPerView: 1.5,
    },
    576: {
      slidesPerView: 2.5,
    },
    768: {
      slidesPerView: 3.5,
    },
    1024: {
      slidesPerView: 5,
    },
  },
});
const serviceCards = document.querySelectorAll(".service-card");
serviceCards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("active");
  });
});

(function () {
  emailjs.init("7-ot6LqXU62u6RUHn");
})();


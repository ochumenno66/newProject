const modal = () => {
  const bottons = document.querySelectorAll('.popup-btn');
  const modal = document.querySelector('.popup');
  const popupClose = modal.querySelector('.popup-close');
  const popupContent = modal.querySelector('.popup-content');

  let progress = 0;
  let idAnimation;

  const animate = () => {
    progress += 0.05;
    popupContent.style.opacity = progress;
    popupContent.style.transform = `scale(${0.8 + 0.2 * progress})`;
    idAnimation = requestAnimationFrame(animate);

    if (progress >= 1) {
      cancelAnimationFrame(idAnimation);
    }
  };

  bottons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (window.innerWidth < 768) {
        modal.style.display = 'block';
        return;
      } else {
        modal.style.display = 'block';
        popupContent.style.opacity = 0;
        popupContent.style.transform = `scale(0.8)`;
        progress = 0;
        idAnimation = requestAnimationFrame(animate);
      }
    });
  });

  modal.addEventListener('click', (e) => {
    if (
      !e.target.closest('.popup-content') ||
      e.target.classList.contains('popup-close')
    ) {
      modal.style.display = 'none';
    }
  });
};

export default modal;

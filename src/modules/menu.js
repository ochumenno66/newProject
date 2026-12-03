const menu = () => {
  const menuBtn = document.querySelector('.menu');
  const menu = document.querySelector('menu');
  const closeBtn = menu.querySelector('.close-btn');
  const menuItems = menu.querySelectorAll('ul>li>a');
  const scrollBtn = document.querySelector('a[href="#service-block"]');

  let idAnimation;

  const handleMenu = () => {
    menu.classList.toggle('active-menu');
  };

  scrollBtn.addEventListener('click', () => {
    const scrollBlock = document.querySelector(scrollBtn.getAttribute('href'));
    smoothScroll(scrollBlock);
  });

  const smoothScroll = (targetBlock) => {
    const startPosition = window.scrollY;
    const targetPosition =
      targetBlock.getBoundingClientRect().top + window.scrollY;
    const distance = targetPosition - startPosition;
    let progress = 0;

    const animate = () => {
      progress += 0.01;
      const currentPosition = distance * progress + startPosition;
      window.scrollTo(0, currentPosition);

      if (progress >= 1) {
        cancelAnimationFrame(idAnimation);
      } else {
        idAnimation = requestAnimationFrame(animate);
      }
    };
    idAnimation = requestAnimationFrame(animate);
  };

  menuBtn.addEventListener('click', handleMenu);
  closeBtn.addEventListener('click', handleMenu);

  menuItems.forEach((menuItem) =>
    menuItem.addEventListener('click', () => {
      const targetBlock = document.querySelector(menuItem.getAttribute('href'));

      handleMenu();
      smoothScroll(targetBlock);
    }),
  );
};

export default menu;

const menu = () => {
  const menu = document.querySelector('menu');
  const main = document.querySelector('main');

  let idAnimation;

  //бургер
  const handleMenu = () => {
    menu.classList.toggle('active-menu');
  };

  //скролл по странице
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

  const toggleMenu = () => {
    document.addEventListener('click', (e) => {
      //обработчики все
      if (e.target.closest('.menu')) {
        handleMenu();
        return;
      }

      if (e.target.closest('.close-btn')) {
        e.preventDefault();
        handleMenu();
        return;
      }

      const menuItem = e.target.closest('menu ul>li>a');

      if (menuItem) {
        e.preventDefault();
        const targetBlock = document.querySelector(
          menuItem.getAttribute('href'),
        );
        handleMenu();
        smoothScroll(targetBlock);
        return;
      }

      const scrollBtn = e.target.closest('main a[href="#service-block"]');
      if (scrollBtn) {
        e.preventDefault();
        const scrollBlock = document.querySelector(
          scrollBtn.getAttribute('href'),
        );
        smoothScroll(scrollBlock);
      }

      if (!e.target.closest('menu') && menu.classList.contains('active-menu')) {
        menu.classList.remove('active-menu');
      }
    });
  };

  toggleMenu();

  // открытие и прокрутка
  /*main.addEventListener('click', (e) => {
    if (e.target.closest('.menu')) {
      handleMenu();
      return;
    }

    const scrollBtn = e.target.closest('a[href="#service-block"]');
    if (scrollBtn) {
      const scrollBlock = document.querySelector(
        scrollBtn.getAttribute('href'),
      );
      smoothScroll(scrollBlock);
    }

    if (!e.target.closest('menu') && menu.classList.contains('active-menu')) {
      menu.classList.remove('active-menu');
    }
  });*/

  //закрытие меню и прокрутка
  /* menu.addEventListener('click', (e) => {
    if (e.target.closest('.close-btn')) {
      handleMenu();
      return;
    }

    const menuItem = e.target.closest('ul>li>a');

    if (menuItem) {
      const targetBlock = document.querySelector(menuItem.getAttribute('href'));
      handleMenu();
      smoothScroll(targetBlock);
    }
  });*/
};

export default menu;

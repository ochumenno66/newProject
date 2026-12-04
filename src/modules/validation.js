const validation = () => {
  const inputsText = document.querySelectorAll('input[type="text"]');
  const inputsPlace = document.querySelectorAll(
    'input[placeholder="Ваше сообщение"]',
  );
  const inputsEmail = document.querySelectorAll('input[type="email"]');
  const inputsTel = document.querySelectorAll('input[type="tel"]');

  const inputs = [...inputsText, ...inputsPlace];

  // текстовые поля
  inputs.forEach((input) => {
    input.addEventListener('blur', (e) => {
      e.target.value = e.target.value
        .replace(/[^а-яА-Я\-\s]/gi, '')
        .replace(/ {2,}/g, ' ')
        .replace(/-{2,}/g, '-')
        .replace(/^[\s\-]+|[\s\-]+$/g, '')
        .toLowerCase()
        .replace(/(^|\s)([а-я])/gi, (match, separator, letter) => {
          return separator + letter.toUpperCase();
        });
    });
  });

  // email поля
  inputsEmail.forEach((input) => {
    input.addEventListener('blur', (e) => {
      e.target.value = e.target.value
        .replace(/[^\w\@\-\.\!\~\*\']/gi, '')
        .replace(/-{2,}/g, '-')
        .replace(/^-+|-+$/g, '');
    });
  });

  // номера телефонов
  inputsTel.forEach((input) => {
    input.addEventListener('blur', (e) => {
      e.target.value = e.target.value
        .replace(/[^\d\(\)\-]/gi, '')
        .replace(/-{2,}/g, '-')
        .replace(/^-+|-+$/g, '');
    });
  });
};

export default validation;

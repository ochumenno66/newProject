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
    input.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^а-яА-Я\-\s]/gi, '');
    });
  });

  // email поля
  inputsEmail.forEach((input) => {
    input.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^\w\@\-\.\!\~\*\']/gi, '');
    });
  });

  // номера телефонов
  inputsTel.forEach((input) => {
    input.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^\d\(\)\-]/gi, '');
    });
  });
};

export default validation;

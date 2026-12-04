const calc = () => {
  const calcSquare = document.querySelector('.calc-square');
  const calcCount = document.querySelector('.calc-count');
  const calcDay = document.querySelector('.calc-day');
  const select = document.querySelector('.calc-type');

  const inputs = [calcSquare, calcCount, calcDay];

  inputs.forEach((input) => {
    input.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D+/g, '');
    });
  });

  select.addEventListener('change', (e) => {
    //console.log(e.target.value);
  });
};

export default calc;

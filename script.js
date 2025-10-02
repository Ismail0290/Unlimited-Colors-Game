// generate a random color

const randomColor = function () {
  const hex = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)];
  }
  return color;
};

console.log(randomColor());

let intervalId;

const startColorGeneration = function () {
  if (!intervalId) {
    intervalId = setInterval(colorGenerator, 1000);
  }

  function colorGenerator() {
    document.body.style.backgroundColor = randomColor();
  }
};

const stopColorGeneration = function () {
  clearInterval(intervalId);
  intervalId = null;
};

document
  .querySelector('#start')
  .addEventListener('click', startColorGeneration);

document.querySelector('#stop').addEventListener('click', stopColorGeneration);
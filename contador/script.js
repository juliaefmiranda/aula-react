let contador = 0;
const display = document.getElementById('contador');
const botao = document.querySelector('button');

botao.addEventListener ('click', () => {
  contador++;
  display.innerText = contador;
});
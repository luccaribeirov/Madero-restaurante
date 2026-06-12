let contador = 0 
if (localStorage.getItem('contador')) {
    contador = parseInt(localStorage.getItem('contador'));
}
function aumentarContador() {
    contador = contador + 1 
localStorage.setItem('contador', contador);

document.getElementById('numero-contador'). textContent = contador
}

function resetarContador() {
    contador = 0 
    localStorage.setItem ('contador', contador);

    document.getElementById('numero-contador').textContent = contador;
}

document.addEventListener('click', function(evento) {
  if (evento.target.className !== 'botao-contador botao-resetar') {
    aumentarContador();
  }
});



let avaliacaoAtual = 0;


const estrelas = document.querySelectorAll('.estrela');
const textoAvaliacao = document.getElementById('texto-avaliacao');
const avaliacaoSalva = document.getElementById('avaliacao-salva');


const mensagens = ['', 'Péssimo', 'Ruim', 'Normal', 'Bom', 'Excelente!'];


function atualizarEstrelas(valor) {
  estrelas.forEach((e, i) => {
    e.classList.toggle('ativa', i < valor);
  });
}


function mostrarAvaliacao(valor) {
  avaliacaoSalva.textContent = '⭐'.repeat(valor) + ' Sua avaliação: ' + mensagens[valor];
  avaliacaoSalva.classList.add('mostrar');
}


window.addEventListener('load', function() {
  console.log('Página carregada');
  console.log('Estrelas encontradas:', estrelas.length);


  estrelas.forEach(estrela => {
    estrela.addEventListener('mouseover', () => {
      let valor = estrela.getAttribute('data-valor');
      console.log('Mouse over estrela:', valor);
      atualizarEstrelas(valor);
      textoAvaliacao.textContent = 'Você vai dar ' + valor + ' estrela(s)';
    });

    estrela.addEventListener('click', () => {
      avaliacaoAtual = estrela.getAttribute('data-valor');
      console.log('Estrela clicada:', avaliacaoAtual);
      mostrarAvaliacao(avaliacaoAtual);
      textoAvaliacao.textContent = 'Obrigado pela sua avaliação!';
    });

    estrela.addEventListener('mouseout', () => {
      atualizarEstrelas(avaliacaoAtual);
      if (avaliacaoAtual == 0) textoAvaliacao.textContent = 'Clique nas estrelas para avaliar';
    });
  });
});



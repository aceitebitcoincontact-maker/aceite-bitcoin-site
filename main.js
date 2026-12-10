// Aceite Bitcoin — interações do site (sem dependências)
// - Menu móvel
// - Revelação suave ao rolar (só movimento funcional e subtil)
// - Ano corrente no rodapé

(function () {
  'use strict';

  // Adiciona a classe "js" ao <html>: só com JavaScript ativo é que os
  // elementos .revelar ficam escondidos até serem revelados. Sem JS,
  // o conteúdo fica sempre visível.
  document.documentElement.classList.add('js');

  // Menu móvel
  var botao = document.querySelector('.menu-botao');
  var nav = document.querySelector('.nav-principal');
  if (botao && nav) {
    botao.addEventListener('click', function () {
      var aberto = nav.classList.toggle('aberto');
      botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
      botao.textContent = aberto ? '✕' : '☰';
    });
    nav.querySelectorAll('a').forEach(function (ligacao) {
      ligacao.addEventListener('click', function () {
        nav.classList.remove('aberto');
        botao.textContent = '☰';
        botao.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Revelação ao rolar
  var elementos = document.querySelectorAll('.revelar');
  if ('IntersectionObserver' in window && elementos.length) {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visivel');
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12 });
    elementos.forEach(function (el) { observador.observe(el); });
  } else {
    elementos.forEach(function (el) { el.classList.add('visivel'); });
  }

  // Ano corrente
  document.querySelectorAll('[data-ano]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();

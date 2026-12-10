/* Aceite Bitcoin: comportamento comum a todas as páginas.
   Sem dependências e sem build. O site funciona sem JavaScript;
   este arquivo só melhora o menu, os filtros e o formulário. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- Menu móvel ---------- */
  var botao = document.querySelector('.menu-botao');
  var nav = document.querySelector('.nav-principal');
  function fecharMenu() {
    if (nav) nav.classList.remove('aberto');
    if (botao) {
      botao.textContent = '☰';
      botao.setAttribute('aria-expanded', 'false');
      botao.setAttribute('aria-label', 'Abrir menu');
    }
  }
  if (botao && nav) {
    botao.addEventListener('click', function () {
      var aberto = nav.classList.toggle('aberto');
      botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
      botao.textContent = aberto ? '✕' : '☰';
      botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && nav.classList.contains('aberto')) { fecharMenu(); botao.focus(); }
    });
  }

  /* ---------- Filtros dos serviços (página inicial) ---------- */
  var botoesFiltro = document.querySelectorAll('.filtro-btn');
  var cartoes = document.querySelectorAll('.cartao-servico');
  var filtroEstado = document.getElementById('filtro-estado');
  botoesFiltro.forEach(function (b) {
    b.addEventListener('click', function () {
      botoesFiltro.forEach(function (x) { x.classList.remove('ativo'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('ativo');
      b.setAttribute('aria-pressed', 'true');
      var f = b.getAttribute('data-filtro');
      var visiveis = 0;
      cartoes.forEach(function (c) {
        var mostra = (f === 'todos' || c.getAttribute('data-categoria') === f);
        c.style.display = mostra ? '' : 'none';
        if (mostra) visiveis++;
      });
      if (filtroEstado) {
        filtroEstado.textContent = visiveis === 1 ? 'Mostrando 1 serviço.' : 'Mostrando ' + visiveis + ' serviços.';
      }
    });
  });

  /* ---------- Ano corrente ---------- */
  document.querySelectorAll('[data-ano]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Formulário de contato: compõe o e-mail (mailto) ---------- */
  var form = document.getElementById('form-contacto');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var valor = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var nome = valor('f-nome');
      var email = valor('f-email');
      var negocio = valor('f-negocio');
      var assunto = valor('f-assunto');
      var mensagem = valor('f-mensagem');
      var corpo = 'Nome: ' + nome + '\nE-mail: ' + email + (negocio ? '\nNegócio: ' + negocio : '') + '\n\n' + mensagem;
      var destino = 'contacto@aceitebitcoin.tech';
      var estado = document.getElementById('form-estado');
      if (estado) {
        estado.hidden = false;
        estado.textContent = 'Abrindo seu programa de e-mail com a mensagem pronta para ' + destino + '.';
      }
      window.location.href = 'mailto:' + destino + '?subject=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo);
    });
  }
})();

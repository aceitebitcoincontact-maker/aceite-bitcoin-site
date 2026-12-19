/* Aceite Bitcoin: comportamento comum a todas as páginas.
   Sem dependências e sem build. O site funciona sem JavaScript;
   este arquivo só melhora o menu e o formulário. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- Menu ----------
     Celular: painel que rola sozinho, Serviços em acordeão, página parada
     por trás e a barra fixa escondida enquanto o menu está aberto.
     Computador: Serviços abre ao passar o rato ou com um clique/toque. */
  var botao = document.querySelector('.menu-botao');
  var nav = document.querySelector('.nav-principal');
  var temSub = document.querySelector('.nav-principal .tem-sub');
  var linkSub = temSub ? temSub.querySelector(':scope > a') : null;

  function abrirSub(abrir) {
    if (!temSub) return;
    temSub.classList.toggle('aberto', abrir);
    if (linkSub) linkSub.setAttribute('aria-expanded', abrir ? 'true' : 'false');
  }
  function fecharMenu() {
    if (nav) nav.classList.remove('aberto');
    document.body.classList.remove('menu-aberto');
    abrirSub(false);
    if (botao) {
      botao.textContent = '☰';
      botao.setAttribute('aria-expanded', 'false');
      botao.setAttribute('aria-label', 'Abrir menu');
    }
  }
  if (botao && nav) {
    botao.addEventListener('click', function () {
      var aberto = nav.classList.toggle('aberto');
      document.body.classList.toggle('menu-aberto', aberto);
      botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
      botao.textContent = aberto ? '✕' : '☰';
      botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
      if (aberto && temSub && temSub.querySelector('.sub a[aria-current]')) abrirSub(true);
    });
    nav.addEventListener('click', function (ev) {
      var a = ev.target.closest('a');
      if (a && a !== linkSub) fecharMenu();
    });
  }
  if (linkSub) {
    /* «Todos os serviços» está dentro do submenu, por isso o título só abre e fecha */
    linkSub.addEventListener('click', function (ev) {
      ev.preventDefault();
      abrirSub(!temSub.classList.contains('aberto'));
    });
  }
  document.addEventListener('click', function (ev) {
    if (temSub && temSub.classList.contains('aberto') && !temSub.contains(ev.target) && !(nav && nav.classList.contains('aberto'))) abrirSub(false);
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape') return;
    if (nav && nav.classList.contains('aberto')) { fecharMenu(); if (botao) botao.focus(); }
    else if (temSub && temSub.classList.contains('aberto')) { abrirSub(false); if (linkSub) linkSub.focus(); }
  });

  /* ---------- Ano corrente ---------- */
  document.querySelectorAll('[data-ano]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Formulário de contato: WhatsApp ou e-mail, sem backend ---------- */
  var form = document.getElementById('form-contacto');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var valor = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var nome = valor('f-nome');
      var email = valor('f-email');
      var negocio = valor('f-negocio');
      var whats = valor('f-whatsapp');
      var tipo = valor('f-tipo');
      var horario = valor('f-horario');
      var assunto = valor('f-assunto');
      var mensagem = valor('f-mensagem');
      var corpo = 'Nome: ' + nome + '\nE-mail: ' + email + (whats ? '\nWhatsApp: ' + whats : '') + (negocio ? '\nNegócio: ' + negocio : '') + (tipo ? '\nTipo de negócio: ' + tipo : '') + (horario ? '\nMelhor horário: ' + horario : '') + '\n\n' + mensagem;
      var canal = (ev.submitter && ev.submitter.value) || 'whatsapp';
      var estado = document.getElementById('form-estado');
      if (canal === 'email') {
        var destino = 'contacto@aceitebitcoin.tech';
        if (estado) {
          estado.hidden = false;
          estado.textContent = 'Abrindo seu programa de e-mail com a mensagem pronta para ' + destino + '.';
        }
        window.location.href = 'mailto:' + destino + '?subject=' + encodeURIComponent('[Site] ' + assunto) + '&body=' + encodeURIComponent(corpo);
      } else {
        if (estado) {
          estado.hidden = false;
          estado.textContent = 'Abrindo o WhatsApp da Aceite com a mensagem pronta. É só tocar em enviar.';
        }
        window.open('https://wa.me/5562996121939?text=' + encodeURIComponent(assunto + '\n\n' + corpo), '_blank', 'noopener');
      }
    });
  }
  /* Barra fixa do celular: só aparece depois de rolar, para não duplicar o cabeçalho */
  var barra = document.querySelector('.barra-movel');
  if (barra) {
    var alternarBarra = function () { barra.classList.toggle('visivel', window.scrollY > 420); };
    window.addEventListener('scroll', alternarBarra, { passive: true });
    alternarBarra();
  }
  var busca=document.getElementById('busca-lista');
  if(busca){var itens=document.querySelectorAll('.faq-item,.glossario-lista > div');
    busca.addEventListener('input',function(){var q=busca.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
      itens.forEach(function(el){var t=el.textContent.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
        el.style.display=(!q||t.indexOf(q)>-1)?'':'none';});});}
})();

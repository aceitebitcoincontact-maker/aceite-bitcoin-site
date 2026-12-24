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
      abrirSub(false); /* Serviços sempre fechado ao abrir o menu */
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
    if (ev.key !== 'Escape') return;    if (nav && nav.classList.contains('aberto')) { fecharMenu(); if (botao) botao.focus(); }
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
    var conversao = /\/(contato|demo|servicos\/conversa-inicial)(\/|$)/.test(location.pathname);
    var rodapeVisivel = false;
    var alternarBarra = function () {
      var mostrar = !conversao && !rodapeVisivel && window.scrollY > 420;
      barra.classList.toggle('visivel', mostrar);
      barra.classList.toggle('oculta', !mostrar);
    };
    window.addEventListener('scroll', alternarBarra, { passive: true });
    if ('IntersectionObserver' in window) {
      var alvos = document.querySelectorAll('.site-footer,.cta-final');
      var obs = new IntersectionObserver(function (es) {
        rodapeVisivel = es.some(function (e) { return e.isIntersecting; });
        alternarBarra();
      }, { threshold: 0.05 });
      alvos.forEach(function (el) { obs.observe(el); });
    }
    alternarBarra();
  }
  var busca=document.getElementById('busca-lista');
  if(busca){var itens=document.querySelectorAll('.faq-item,.glossario-lista > div');
    busca.addEventListener('input',function(){var q=busca.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
      itens.forEach(function(el){var t=el.textContent.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
        el.style.display=(!q||t.indexOf(q)>-1)?'':'none';});});} var GA_ID='';if(GA_ID){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});var escolha=null;try{escolha=localStorage.getItem('aceite-consentimento');}catch(e){}var carregar=function(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(s);gtag('js',new Date());gtag('config',GA_ID,{anonymize_ip:true});};if(escolha==='aceite'){gtag('consent','update',{analytics_storage:'granted'});carregar();}else if(!escolha){var b=document.createElement('div');b.setAttribute('role','dialog');b.setAttribute('aria-label','Consentimento de cookies');b.style.cssText='position:fixed;left:16px;right:16px;bottom:96px;z-index:9999;background:#123F31;color:#FFFCF0;border-radius:18px;padding:18px;box-shadow:0 18px 40px rgba(0,0,0,.3);font:inherit';b.innerHTML='<p style="margin:0 0 12px">Usamos Google Analytics só com o seu consentimento, para perceber como o site é usado. <a href="/cookies" style="color:#CCF4A2;font-weight:700">Política de Cookies</a></p>';var estilo='flex:1;padding:.8em 1em;border-radius:999px;border:2px solid #FFFCF0;background:#FFFCF0;color:#123F31;font:inherit;font-weight:700;cursor:pointer';var linha=document.createElement('div');linha.style.cssText='display:flex;gap:10px;flex-wrap:wrap';var ba=document.createElement('button');ba.type='button';ba.textContent='Aceitar';ba.style.cssText=estilo;var br=document.createElement('button');br.type='button';br.textContent='Recusar';br.style.cssText=estilo;ba.onclick=function(){try{localStorage.setItem('aceite-consentimento','aceite');}catch(e){}gtag('consent','update',{analytics_storage:'granted'});carregar();b.remove();};br.onclick=function(){try{localStorage.setItem('aceite-consentimento','recusa');}catch(e){}b.remove();};linha.appendChild(ba);linha.appendChild(br);b.appendChild(linha);document.body.appendChild(b);}}
})();
/*ga*/
(function(){var GA_ID='G-T08HNX0VQB';window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});var escolha=null;try{escolha=localStorage.getItem('aceite-consentimento');}catch(e){}var carregar=function(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(s);gtag('js',new Date());gtag('config',GA_ID,{anonymize_ip:true});};if(escolha==='aceite'){gtag('consent','update',{analytics_storage:'granted'});carregar();}else if(!escolha){var b=document.createElement('div');b.setAttribute('role','dialog');b.setAttribute('aria-label','Consentimento de cookies');b.style.cssText='position:fixed;left:16px;right:16px;bottom:96px;z-index:9999;background:#123F31;color:#FFFCF0;border-radius:18px;padding:18px;box-shadow:0 18px 40px rgba(0,0,0,.3)';b.innerHTML='<p style="margin:0 0 12px">Usamos Google Analytics só com o seu consentimento, para perceber como o site é usado. <a href="/cookies" style="color:#CCF4A2;font-weight:700">Política de Cookies</a></p>';var estilo='flex:1;padding:.8em 1em;border-radius:999px;border:2px solid #FFFCF0;background:#FFFCF0;color:#123F31;font:inherit;font-weight:700;cursor:pointer';var linha=document.createElement('div');linha.style.cssText='display:flex;gap:10px;flex-wrap:wrap';var ba=document.createElement('button');ba.type='button';ba.textContent='Aceitar';ba.style.cssText=estilo;var br=document.createElement('button');br.type='button';br.textContent='Recusar';br.style.cssText=estilo;ba.onclick=function(){try{localStorage.setItem('aceite-consentimento','aceite');}catch(e){}gtag('consent','update',{analytics_storage:'granted'});carregar();b.remove();};br.onclick=function(){try{localStorage.setItem('aceite-consentimento','recusa');}catch(e){}b.remove();};linha.appendChild(ba);linha.appendChild(br);b.appendChild(linha);document.body.appendChild(b);}})();

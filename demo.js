// Aceite Bitcoin — demonstração interativa do fluxo de pagamento
// Simulação apenas: não cria faturas reais, não recebe pagamentos e o
// código apresentado é ilustrativo (não é um QR de pagamento real).
// O som (sinal de "pagamento recebido") só toca depois de um clique do
// visitante e pode ser silenciado. Nunca há som automático.

(function () {
  'use strict';

  var raiz = document.getElementById('demo-pagamento');
  if (!raiz) return;

  var passos = Array.prototype.slice.call(raiz.querySelectorAll('.demo-passo'));
  var estado = raiz.querySelector('#demo-estado');
  var progresso = raiz.querySelector('#demo-progresso');
  var botaoSimular = raiz.querySelector('#demo-simular');
  var botaoRepor = raiz.querySelector('#demo-repor');
  var botaoSom = raiz.querySelector('#demo-som');
  var somLigado = true;
  var contextoAudio = null;

  function marcarPasso(indice) {
    passos.forEach(function (el, i) {
      el.classList.toggle('feito', i < indice);
      el.classList.toggle('ativo', i === indice);
    });
    if (progresso) progresso.style.width = (indice / (passos.length - 1)) * 100 + '%';
  }

  function sinalSonoro() {
    if (!somLigado) return;
    try {
      if (!contextoAudio) contextoAudio = new (window.AudioContext || window.webkitAudioContext)();
      var osc = contextoAudio.createOscillator();
      var ganho = contextoAudio.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, contextoAudio.currentTime);
      osc.frequency.setValueAtTime(1318.5, contextoAudio.currentTime + 0.12);
      ganho.gain.setValueAtTime(0.0001, contextoAudio.currentTime);
      ganho.gain.exponentialRampToValueAtTime(0.12, contextoAudio.currentTime + 0.02);
      ganho.gain.exponentialRampToValueAtTime(0.0001, contextoAudio.currentTime + 0.5);
      osc.connect(ganho).connect(contextoAudio.destination);
      osc.start();
      osc.stop(contextoAudio.currentTime + 0.55);
    } catch (e) { /* sem som se o navegador não permitir */ }
  }

  function simular() {
    marcarPasso(1);
    estado.className = 'demo-estado espera';
    estado.innerHTML = 'A aguardar pagamento… o cliente lê o código com a carteira dele.';
    botaoSimular.disabled = true;
    botaoSimular.textContent = 'A aguardar pagamento…';
    window.setTimeout(function () {
      marcarPasso(2);
      estado.className = 'demo-estado pago';
      estado.innerHTML = '<span class="certo">✓</span>Pagamento recebido — o valor vai direto para a carteira da loja.';
      botaoSimular.textContent = 'Pagamento recebido ✓';
      sinalSonoro();
      if (botaoRepor) botaoRepor.hidden = false;
    }, 2200);
  }

  function repor() {
    marcarPasso(0);
    estado.className = 'demo-estado espera';
    estado.textContent = 'Fatura criada. Mostre o código ao cliente para ele pagar.';
    botaoSimular.disabled = false;
    botaoSimular.textContent = 'Simular pagamento do cliente';
    if (botaoRepor) botaoRepor.hidden = true;
  }

  if (botaoSimular) botaoSimular.addEventListener('click', simular);
  if (botaoRepor) botaoRepor.addEventListener('click', repor);
  if (botaoSom) {
    botaoSom.addEventListener('click', function () {
      somLigado = !somLigado;
      botaoSom.textContent = somLigado ? '🔔 Som ligado' : '🔕 Som desligado';
      botaoSom.setAttribute('aria-pressed', somLigado ? 'true' : 'false');
    });
  }

  marcarPasso(0);
})();

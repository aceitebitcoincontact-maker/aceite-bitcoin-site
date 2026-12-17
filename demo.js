/* Aceite Bitcoin: demonstração interativa (só na página /demo).
   É uma simulação: não cria faturas, não recebe pagamentos e não fala com
   nenhum servidor. O som só toca depois de um clique do visitante. */
(function () {
  'use strict';
  var raiz = document.getElementById('demo-pagamento');
  if (!raiz) return;

  var passos = Array.prototype.slice.call(raiz.querySelectorAll('.demo-passo'));
  var estado = raiz.querySelector('#demo-estado');
  var progresso = raiz.querySelector('#demo-progresso');
  var caixaProgresso = raiz.querySelector('#demo-progresso-caixa');
  var botaoSimular = raiz.querySelector('#demo-simular');
  var botaoRepor = raiz.querySelector('#demo-repor');
  var botaoSom = raiz.querySelector('#demo-som');
  var somLigado = true;
  var contextoAudio = null;
  var temporizador = null;

  function marcarPasso(indice) {
    passos.forEach(function (el, i) {
      el.classList.toggle('feito', i < indice);
      el.classList.toggle('ativo', i === indice);
    });
    var pct = passos.length > 1 ? (indice / (passos.length - 1)) * 100 : 0;
    if (progresso) progresso.style.width = pct + '%';
    if (caixaProgresso) caixaProgresso.setAttribute('aria-valuenow', String(Math.round(pct)));
  }

  function audio() {
    if (!somLigado) return null;
    try {
      if (!contextoAudio) contextoAudio = new (window.AudioContext || window.webkitAudioContext)();
      if (contextoAudio.state === 'suspended') contextoAudio.resume();
      return contextoAudio;
    } catch (e) { return null; }
  }

  function sinalSonoro() {
    var ctx = audio();
    if (!ctx) return;
    try {
      var osc = ctx.createOscillator();
      var ganho = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.setValueAtTime(1318.5, ctx.currentTime + 0.12);
      ganho.gain.setValueAtTime(0.0001, ctx.currentTime);
      ganho.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.02);
      ganho.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
      osc.connect(ganho).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.55);
    } catch (e) { /* sem som se o navegador não permitir */ }
  }

  function simular() {
    audio();
    marcarPasso(1);
    estado.className = 'demo-estado espera';
    estado.textContent = 'Aguardando pagamento… o cliente lê o código com a carteira dele.';
    botaoSimular.disabled = true;
    botaoSimular.textContent = 'Aguardando pagamento…';
    temporizador = window.setTimeout(function () {
      temporizador = null;
      marcarPasso(2);
      estado.className = 'demo-estado pago';
      estado.textContent = '';
      var certo = document.createElement('span');
      certo.className = 'certo';
      certo.textContent = '✓';
      estado.appendChild(certo);
      estado.appendChild(document.createTextNode('Pagamento recebido. O valor vai direto para a carteira da loja.'));
      botaoSimular.textContent = 'Pagamento recebido ✓';
      sinalSonoro();
      if (botaoRepor) botaoRepor.hidden = false;
      var cta = document.getElementById('demo-cta'); if (cta) cta.hidden = false;
    }, 2200);
  }

  function repor() {
    if (temporizador) { window.clearTimeout(temporizador); temporizador = null; }
    marcarPasso(0);
    estado.className = 'demo-estado espera';
    estado.textContent = 'Fatura criada. Mostre o código ao cliente para ele pagar.';
    botaoSimular.disabled = false;
    botaoSimular.textContent = 'Simular pagamento do cliente';
    if (botaoRepor) botaoRepor.hidden = true;
    var cta2 = document.getElementById('demo-cta'); if (cta2) cta2.hidden = true;
  }

  if (botaoSimular) botaoSimular.addEventListener('click', simular);
  if (botaoRepor) botaoRepor.addEventListener('click', repor);
  if (botaoSom) {
    botaoSom.addEventListener('click', function () {
      somLigado = !somLigado;
      botaoSom.textContent = somLigado ? 'Som ligado' : 'Som desligado';
      botaoSom.setAttribute('aria-pressed', somLigado ? 'true' : 'false');
    });
  }
  marcarPasso(0);
})();

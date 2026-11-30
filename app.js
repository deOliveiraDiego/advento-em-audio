// Advento em áudio · protótipo sem pagamento nem integração.
(function () {
  "use strict";

  // Modal "Protótipo: pagamento ainda não integrado"
  var dialogo = document.getElementById("checkout");
  var ultimoGatilho = null;

  document.querySelectorAll("[data-abrir-checkout]").forEach(function (botao) {
    botao.addEventListener("click", function () {
      ultimoGatilho = botao;
      if (dialogo && typeof dialogo.showModal === "function") {
        dialogo.showModal();
      } else {
        window.alert("Protótipo: pagamento ainda não integrado.");
      }
    });
  });

  if (dialogo) {
    dialogo.addEventListener("click", function (evento) {
      if (evento.target === dialogo) dialogo.close();
    });
    dialogo.addEventListener("close", function () {
      if (ultimoGatilho) ultimoGatilho.focus();
    });
  }

  // Abas do vídeo (horizontal / vertical)
  var abas = Array.prototype.slice.call(document.querySelectorAll('.abas [role="tab"]'));
  function ativar(aba) {
    abas.forEach(function (outra) {
      var ativa = outra === aba;
      outra.setAttribute("aria-selected", String(ativa));
      outra.tabIndex = ativa ? 0 : -1;
      var painel = document.getElementById(outra.getAttribute("aria-controls"));
      if (!painel) return;
      painel.hidden = !ativa;
      if (!ativa) painel.querySelectorAll("video").forEach(function (v) { v.pause(); });
    });
  }
  abas.forEach(function (aba, i) {
    aba.addEventListener("click", function () { ativar(aba); });
    aba.addEventListener("keydown", function (evento) {
      var alvo = null;
      if (evento.key === "ArrowRight") alvo = abas[(i + 1) % abas.length];
      if (evento.key === "ArrowLeft") alvo = abas[(i - 1 + abas.length) % abas.length];
      if (alvo) { evento.preventDefault(); ativar(alvo); alvo.focus(); }
    });
  });

  // Uma mídia por vez
  var midias = document.querySelectorAll("audio, video");
  midias.forEach(function (m) {
    m.addEventListener("play", function () {
      midias.forEach(function (outra) { if (outra !== m) outra.pause(); });
    });
  });

  // "Hoje é o dia N de 27" (29/11/2026 a 25/12/2026)
  var hojes = document.querySelectorAll(".hoje");
  hojes.forEach(function (hoje) {
    var agora = new Date();
    var inicio = new Date(2026, 10, 29);
    var dataHoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
    var dia = Math.round((dataHoje - inicio) / 86400000) + 1;
    if (dia >= 1 && dia <= 27) {
      var resto = 27 - dia;
      hoje.textContent = dia === 27 ? "Hoje é o dia de Natal, dia 27 de 27"
        : "Hoje é o dia " + dia + " de 27" + (hoje.classList.contains("hoje-oferta") ? " · faltam " + resto + (resto === 1 ? " dia" : " dias") + " para o Natal" : "");
      hoje.hidden = false;
    } else if (dia < 1) {
      hoje.textContent = "O Advento começa no domingo, 29 de novembro";
      hoje.hidden = false;
    }
  });
})();

// =========================================================
// CONFIGURAÇÃO DO E-BOOK
// Quando tiver o PDF pronto, salve-o na pasta "assets" e
// ajuste o caminho/nome abaixo, se necessário.
// =========================================================
const EBOOK_CONFIG = {
  caminhoArquivo: "assets/ebook-policial.pdf",
  nomeParaDownload: "Guia-Carreira-Policial.pdf"
};

document.addEventListener("DOMContentLoaded", () => {
  iniciarMenuMobile();
  iniciarAbasCarreira();
  iniciarBotaoEbook();
});

// 1. Controle do menu em telas menores
function iniciarMenuMobile() {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (!menuToggle || !navMenu) return;

  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

// 2. Alternância das abas na página carreira.html
function iniciarAbasCarreira() {
  const botoes = document.querySelectorAll(".tab-btn");
  const conteudos = document.querySelectorAll(".tab-content");

  if (botoes.length === 0) return;

  botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
      const alvo = botao.dataset.target;

      botoes.forEach((b) => b.classList.remove("active"));
      conteudos.forEach((c) => c.classList.remove("active"));

      botao.classList.add("active");
      document.getElementById(alvo)?.classList.add("active");
    });
  });
}

// 3. Configuração e feedback do download do PDF em ebook.html
function iniciarBotaoEbook() {
  const btnDownload = document.getElementById("btnDownloadEbook");
  const feedback = document.getElementById("downloadFeedback");

  if (!btnDownload) return;

  // Define o link e força o navegador a baixar com o nome escolhido
  btnDownload.setAttribute("href", EBOOK_CONFIG.caminhoArquivo);
  btnDownload.setAttribute("download", EBOOK_CONFIG.nomeParaDownload);

  btnDownload.addEventListener("click", () => {
    if (feedback) {
      feedback.textContent = `Download iniciado: ${EBOOK_CONFIG.nomeParaDownload}`;
    }
  });
}
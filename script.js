// ============================================
// JAVASCRIPT - Portal Empregabilidade Curitiba
// Funcionalidades interativas para o site
// ============================================

// 1. MENU MOBILE - Mostra/esconde menu no celular
// ============================================
function toggleMenu() {
  const nav = document.querySelector(".nav");
  if (nav) nav.classList.toggle("ativo");
}

// Cria botão hamburguer para mobile automaticamente
function criarMenuMobile() {
  const nav = document.querySelector(".nav");
  if (!nav) return;

  const btnMobile = document.createElement("button");
  btnMobile.className = "menu-mobile-btn";
  btnMobile.innerHTML = "☰ Menu";
  btnMobile.onclick = toggleMenu;
  nav.parentNode.insertBefore(btnMobile, nav);
}

// 2. SCROLL SUAVE - Navegação suave entre seções
// ============================================
function scrollSuave() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

// 3. ANO ATUAL AUTOMÁTICO - Atualiza o ano no footer
// ============================================
function atualizarAno() {
  const anoElement = document.getElementById("ano-atual");
  if (anoElement) {
    anoElement.textContent = new Date().getFullYear();
  }
}

// 4. MODO ESCURO/CLARO - Toggle de tema
// ============================================
function toggleTema() {
  const body = document.body;
  const btn = document.getElementById("btn-tema");

  body.classList.toggle("modo-escuro");

  if (body.classList.contains("modo-escuro")) {
    localStorage.setItem("tema", "escuro");
    if (btn) btn.textContent = "☀️ Modo Claro";
  } else {
    localStorage.setItem("tema", "claro");
    if (btn) btn.textContent = "🌙 Modo Escuro";
  }
}

// Verifica tema salvo ao carregar
function verificarTemaSalvo() {
  const tema = localStorage.getItem("tema");
  if (tema === "escuro") {
    document.body.classList.add("modo-escuro");
    const btn = document.getElementById("btn-tema");
    if (btn) btn.textContent = "☀️ Modo Claro";
  }
}

// 5. PROGRESSO DE LEITURA - Barra no topo
// ============================================
function barraProgresso() {
  const barra = document.createElement("div");
  barra.id = "barra-progresso";
  barra.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 4px;
    background: linear-gradient(90deg, #3498db, #2ecc71);
    width: 0%;
    z-index: 9999;
    transition: width 0.1s;
  `;
  document.body.appendChild(barra);

  window.addEventListener("scroll", function () {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    // Evita divisão por zero
    if (docHeight <= 0) return;

    const progresso = (scrollTop / docHeight) * 100;
    barra.style.width = progresso + "%";
  });
}

// 6. COPIAR LINK - Para compartilhar vagas
// ============================================
function copiarLink(botao, url) {
  navigator.clipboard.writeText(url).then(function () {
    const original = botao.textContent;
    botao.textContent = "✓ Copiado!";
    botao.style.background = "#27ae60";

    setTimeout(function () {
      botao.textContent = original;
      botao.style.background = "";
    }, 2000);
  });
}

// 7. CONTADOR DE VISITAS - Local (simulado)
// ============================================
function contadorVisitas() {
  let visitas = localStorage.getItem("visitas-portal") || 0;
  visitas = parseInt(visitas) + 1;
  localStorage.setItem("visitas-portal", visitas);

  const elemento = document.getElementById("contador-visitas");
  if (elemento) {
    elemento.textContent = "Você visitou este portal " + visitas + " vezes";
  }
}

// 8. PERGUNTAS CLICÁVEIS - Mostra/esconde respostas
// ============================================
function toggleResposta(elemento) {
  const resposta = elemento.querySelector(".resposta");
  if (resposta) {
    resposta.classList.toggle("ativa");
    const icone = elemento.querySelector(".toggle-icone");
    if (icone) {
      icone.textContent = resposta.classList.contains("ativa") ? "▲" : "▼";
    }
  }
}

// Inicializa perguntas clicáveis
function inicializarPerguntas() {
  document.querySelectorAll(".pergunta-clicavel").forEach((pergunta) => {
    pergunta.addEventListener("click", function () {
      toggleResposta(this);
    });
  });
}

// 9. ANIMAÇÃO AO SCROLL - Elementos aparecem ao rolar
// ============================================
function animacaoScroll() {
  const elementos = document.querySelectorAll(".animar-scroll");
  if (elementos.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visivel");
        }
      });
    },
    { threshold: 0.1 },
  );

  elementos.forEach(function (el) {
    observer.observe(el);
  });
}

// 10. FILTRO DE VAGAS - Busca em tempo real
// ============================================
function filtrarVagas() {
  const input = document.getElementById("busca-vagas");
  if (!input) return;

  input.addEventListener("input", function () {
    const termo = this.value.toLowerCase();
    const cards = document.querySelectorAll(".site-card");

    cards.forEach((card) => {
      const texto = card.textContent.toLowerCase();
      if (texto.includes(termo)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
}

// ============================================
// INICIALIZAÇÃO - Executa quando página carrega
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  criarMenuMobile();
  scrollSuave();
  atualizarAno();
  verificarTemaSalvo();
  barraProgresso();
  contadorVisitas();
  inicializarPerguntas();
  animacaoScroll();
  filtrarVagas();

  // Adiciona classe de animação em cards
  document
    .querySelectorAll(".card, .site-card, .dica-card")
    .forEach(function (el) {
      el.classList.add("animar-scroll");
    });

  console.log("✅ Portal Empregabilidade Curitiba carregado com sucesso!");
});

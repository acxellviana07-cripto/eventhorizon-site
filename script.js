/* =========================
   EVENTHORIZON - SCRIPT.JS
   Desenvolvido por Acxell Viana © 2026
========================= */

/* =========================
   MENU LATERAL
========================= */

const menu = document.getElementById("menu");
const abrirMenu = document.getElementById("abrirMenu");
const fecharMenu = document.getElementById("fecharMenu");

// Abrir menu
abrirMenu.addEventListener("click", () => {
  menu.classList.add("ativo");
});

// Fechar menu
fecharMenu.addEventListener("click", () => {
  menu.classList.remove("ativo");
});

/* =========================
   FECHAR MENU AO CLICAR FORA
========================= */

document.addEventListener("click", (e) => {
  if (!menu.contains(e.target) && !abrirMenu.contains(e.target)) {
    menu.classList.remove("ativo");
  }
});

/* =========================
   PESQUISA (SIMULADA)
========================= */

const searchInput = document.querySelector(".pesquisa input");

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    alert(
      "🔍 Buscando: " +
        searchInput.value +
        "\n\n(Essa é uma versão fictícia do sistema de busca)",
    );
    searchInput.value = "";
  }
});

/* =========================
   BOTÕES DE COMPRA (SIMULAÇÃO)
========================= */

const botoesComprar = document.querySelectorAll(".card button");

botoesComprar.forEach((botao) => {
  botao.addEventListener("click", () => {
    alert(
      "🎟️ Ingresso selecionado!\n\nRedirecionando para pagamento (simulação).",
    );
  });
});

/* =========================
   CATEGORIAS (SCROLL SUAVE)
========================= */

const categorias = document.querySelectorAll(".categoria");

categorias.forEach((cat) => {
  cat.addEventListener("click", () => {
    cat.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});

/* =========================
   EFEITO SIMPLES DE ENTRADA
========================= */

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  {
    threshold: 0.2,
  },
);

cards.forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "0.6s ease";
  observer.observe(card);
});

/* =========================
   ALERTA DE BOAS-VINDAS
========================= */

window.addEventListener("load", () => {
  setTimeout(() => {
    alert(
      "🎉 Bem-vindo ao EVENTHORIZON!\nO seu próximo grande evento começa aqui.",
    );
  }, 800);
});

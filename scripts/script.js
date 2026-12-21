function closeMenu() {
  const menuToggle = document.getElementById("close-menu");
  if (menuToggle) {
    menuToggle.checked = false;
  }
}

const menu = document.querySelector(".menu");

if (menu) {
  menu.addEventListener("click", (event) => {
    // Só fecha o menu quando o clique for em um link de navegação.
    // Cliques em <summary>/<details> (abrir/fechar submenu) não devem fechar o menu.
    const link = event.target.closest("a");
    if (link) {
      setTimeout(closeMenu, 0);
    }
  });
}

const pdfjsLib = window.pdfjsLib;

if (pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

  document.querySelectorAll(".game-card").forEach(async (card) => {
    const link = card.querySelector(".pdf-link");
    if (!link) return;

    const canvas = document.createElement("canvas");
    canvas.classList.add("pdf-thumbnail");
    card.insertBefore(canvas, card.firstChild);

    try {
      const pdf = await pdfjsLib.getDocument(link.href).promise;
      const page = await pdf.getPage(1);
      const viewport = page.getViewport({ scale: 1.2 });

      canvas.width = viewport.width;
      canvas.height = viewport.height;

      await page.render({
        canvasContext: canvas.getContext("2d"),
        viewport,
      }).promise;
    } catch {
      canvas.remove();
    }
  });
}

function readAccessibilityPreference(key) {
  try {
    return window.localStorage.getItem(`acex-accessibility-${key}`);
  } catch {
    return null;
  }
}

function saveAccessibilityPreference(key, value) {
  try {
    window.localStorage.setItem(`acex-accessibility-${key}`, String(value));
  } catch {
    return;
  }
}

const accessibilityControls = document.querySelector(".accessibility-controls");
const accessibilityToggle = document.getElementById("accessibility-toggle");
const accessibilityPanel = document.getElementById("accessibility-panel");
const accessibilityStatus = document.getElementById("accessibility-status");

function announceAccessibilityChange(message) {
  if (accessibilityStatus) {
    accessibilityStatus.textContent = message;
  }
}

function setAccessibilityPanel(open) {
  if (!accessibilityToggle || !accessibilityPanel) return;

  accessibilityPanel.hidden = !open;
  accessibilityToggle.setAttribute("aria-expanded", String(open));
  accessibilityToggle.setAttribute(
    "aria-label",
    open
      ? "Fechar opções de acessibilidade"
      : "Abrir opções de acessibilidade",
  );
}

if (accessibilityControls && accessibilityToggle && accessibilityPanel) {
  accessibilityToggle.addEventListener("click", () => {
    const open = accessibilityToggle.getAttribute("aria-expanded") !== "true";
    setAccessibilityPanel(open);
  });

  document.addEventListener("click", (event) => {
    if (
      !accessibilityPanel.hidden &&
      !accessibilityControls.contains(event.target)
    ) {
      setAccessibilityPanel(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !accessibilityPanel.hidden) {
      setAccessibilityPanel(false);
      accessibilityToggle.focus();
    }
  });
}

const root = document.documentElement;
const increaseFontButton = document.getElementById("increase-font");
const decreaseFontButton = document.getElementById("decrease-font");
const resetFontButton = document.getElementById("reset-font");
const defaultRootFontSize =
  Number.parseFloat(window.getComputedStyle(root).fontSize) || 16;
const minimumFontStep = -2;
const maximumFontStep = 4;
const savedFontStep = Number(readAccessibilityPreference("font-step"));
let fontStep = Number.isFinite(savedFontStep)
  ? Math.min(
      maximumFontStep,
      Math.max(minimumFontStep, Math.round(savedFontStep)),
    )
  : 0;

function applyFontSize(announce = false) {
  if (fontStep === 0) {
    root.style.removeProperty("font-size");
  } else {
    root.style.fontSize = `${defaultRootFontSize * (1 + fontStep / 10)}px`;
  }

  if (increaseFontButton && decreaseFontButton && resetFontButton) {
    increaseFontButton.disabled = fontStep >= maximumFontStep;
    decreaseFontButton.disabled = fontStep <= minimumFontStep;
    resetFontButton.disabled = fontStep === 0;
  }

  saveAccessibilityPreference("font-step", fontStep);

  if (announce) {
    announceAccessibilityChange(
      `Tamanho da fonte: ${100 + fontStep * 10} por cento.`,
    );
  }
}

if (increaseFontButton && decreaseFontButton && resetFontButton) {
  increaseFontButton.addEventListener("click", () => {
    fontStep = Math.min(maximumFontStep, fontStep + 1);
    applyFontSize(true);
  });

  decreaseFontButton.addEventListener("click", () => {
    fontStep = Math.max(minimumFontStep, fontStep - 1);
    applyFontSize(true);
  });

  resetFontButton.addEventListener("click", () => {
    fontStep = 0;
    applyFontSize(true);
  });
}

applyFontSize();

const contrastButton = document.getElementById("contrast-toggle");
let highContrastEnabled =
  readAccessibilityPreference("high-contrast") === "true";

function applyHighContrast(announce = false) {
  root.classList.toggle("high-contrast", highContrastEnabled);

  if (contrastButton) {
    contrastButton.setAttribute("aria-pressed", String(highContrastEnabled));
    contrastButton.title = highContrastEnabled
      ? "Desativar alto contraste"
      : "Ativar alto contraste";
  }

  saveAccessibilityPreference("high-contrast", highContrastEnabled);

  if (announce) {
    announceAccessibilityChange(
      `Alto contraste ${highContrastEnabled ? "ativado" : "desativado"}.`,
    );
  }
}

if (contrastButton) {
  contrastButton.addEventListener("click", () => {
    highContrastEnabled = !highContrastEnabled;
    applyHighContrast(true);
  });
}

applyHighContrast();

const grayscaleButton = document.getElementById("grayscale-toggle");
let grayscaleEnabled = readAccessibilityPreference("grayscale") === "true";

function applyGrayscale(announce = false) {
  root.classList.toggle("grayscale-images", grayscaleEnabled);

  if (grayscaleButton) {
    grayscaleButton.setAttribute("aria-pressed", String(grayscaleEnabled));
    grayscaleButton.title = grayscaleEnabled
      ? "Restaurar cores das imagens"
      : "Ativar imagens em preto e branco";
  }

  saveAccessibilityPreference("grayscale", grayscaleEnabled);

  if (announce) {
    announceAccessibilityChange(
      `Imagens em preto e branco ${
        grayscaleEnabled ? "ativadas" : "desativadas"
      }.`,
    );
  }
}

if (grayscaleButton) {
  grayscaleButton.addEventListener("click", () => {
    grayscaleEnabled = !grayscaleEnabled;
    applyGrayscale(true);
  });
}

applyGrayscale();
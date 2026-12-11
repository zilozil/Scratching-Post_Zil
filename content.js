"use strict";

const CAT_URL = browser.runtime.getURL("assets/cat.svg");
const STATE_KEY = "enabled";
const EDITOR_PATH = /\/projects\/editor|^\/editor(\/|$)/;

function applyState(enabled) {
  document.documentElement.dataset.spz = enabled ? "on" : "off";
}

function updateEditorFlag() {
  document.documentElement.dataset.spzEditor = EDITOR_PATH.test(location.pathname) ? "1" : "0";
}

function swapLogo(img) {
  if (img.classList.contains("spz-cat")) return;
  if (!img.dataset.spzOriginal) {
    img.dataset.spzOriginal = img.getAttribute("src") || "";
  }
  img.src = CAT_URL;
  img.classList.add("spz-cat");
}

function restoreLogo(img) {
  if (!img.classList.contains("spz-cat")) return;
  if (img.dataset.spzOriginal) {
    img.src = img.dataset.spzOriginal;
  }
  img.classList.remove("spz-cat");
}

function swapAllLogos() {
  const candidates = new Set();

  document.querySelectorAll(
    '#navigation .logo img, #footer .logo img, a.logo img, img[src*="logo"], .navbar_logo img, img[class*="scratch-logo"]'
  ).forEach((img) => candidates.add(img));

  candidates.forEach(swapLogo);
}

function observePage() {
  const observer = new MutationObserver(() => {
    if (document.documentElement.dataset.spz === "on") {
      swapAllLogos();
    }
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
}

function init() {
  updateEditorFlag();
  window.addEventListener("popstate", updateEditorFlag);

  browser.storage.local.get(STATE_KEY).then((result) => {
    const enabled = result[STATE_KEY] !== false;
    applyState(enabled);
    if (enabled) swapAllLogos();
  }).catch(() => {
    applyState(true);
    swapAllLogos();
  });

  browser.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !(STATE_KEY in changes)) return;
    const enabled = changes[STATE_KEY].newValue !== false;
    applyState(enabled);
    if (enabled) {
      swapAllLogos();
    } else {
      document.querySelectorAll("img.spz-cat").forEach(restoreLogo);
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", swapAllLogos);
  } else {
    swapAllLogos();
  }

  observePage();
}

init();

function getCurrentFolder() {
  const path = decodeURIComponent(window.location.pathname).toLowerCase();
  if (path.includes("/spanish/")) return "spanish";
  if (path.includes("/english/")) return "english";
  if (path.includes("/data collection/") || path.includes("/data-collection/")) {
    return "data-collection";
  }
  return null;
}

function resolveActiveLang() {
  const folder = getCurrentFolder();
  if (folder === "spanish") return "es";
  if (folder === "english") return "en";

  return localStorage.getItem("lang") || document.documentElement.lang || "en";
}

function getRelativePathInsideLangFolder() {
  const decoded = decodeURIComponent(window.location.pathname);
  const match = decoded.match(/\/(?:english|spanish)\/(.+)$/i);
  return match ? match[1] : decoded.split("/").pop() || "index.html";
}

function getSiblingPageHref(targetLang) {
  const targetFolder = targetLang === "es" ? "spanish" : "english";
  const currentFolder = getCurrentFolder();
  const relPath = getRelativePathInsideLangFolder();

  if (currentFolder === targetFolder) {
    return window.location.pathname;
  }

  if (currentFolder === "english" || currentFolder === "spanish") {
    return "../" + targetFolder + "/" + relPath;
  }

  return "../" + targetFolder + "/index.html";
}

function setLanguage(lang) {
  document.querySelectorAll("[data-en]").forEach(function (el) {
    var text = el.getAttribute("data-" + lang);
    if (!text) return;

    if (el.hasAttribute("placeholder")) {
      el.placeholder = text;
    } else if (
      el.tagName === "INPUT" &&
      (el.type === "submit" || el.type === "reset" || el.type === "button")
    ) {
      el.value = text;
    } else if (el.dataset.html === "true") {
      el.innerHTML = text;
    } else {
      el.textContent = text;
    }
  });

  document.documentElement.lang = lang;
  localStorage.setItem("lang", lang);
  rewriteNavLinks(lang);
}

document.addEventListener("DOMContentLoaded", function () {
  const activeLang = resolveActiveLang();
  setLanguage(activeLang);

  document
    .querySelectorAll("#langMenu a, .dropdown-menu a")
    .forEach(function (link) {
      link.addEventListener("click", function (e) {
        const rawHref = (link.getAttribute("href") || "").trim();
        const label = link.textContent.trim().toLowerCase();
        const targetLang =
          link.dataset.lang ||
          (label.includes("espa") || rawHref.includes("/spanish/") ? "es" : "en");

        localStorage.setItem("lang", targetLang);

        const currentFolder = getCurrentFolder();
        const currentFile =
          decodeURIComponent(window.location.pathname).split("/").pop() ||
          "index.html";

        if (
          (currentFolder === "spanish" && targetLang === "en") ||
          (currentFolder === "english" && targetLang === "es")
        ) {
          e.preventDefault();
          window.location.href = getSiblingPageHref(targetLang, currentFile);
          return;
        }

        setLanguage(targetLang);
        if (!rawHref || rawHref === "#" || rawHref.startsWith("javascript:")) {
          e.preventDefault();
        }
      });
    });
});
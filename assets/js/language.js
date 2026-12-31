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

  // data-collection (or any neutral folder) follows the active stored/document language
  return localStorage.getItem("lang") || document.documentElement.lang || "en";
}

function getSiblingPageHref(targetLang, filename) {
  const targetFolder = targetLang === "es" ? "spanish" : "english";
  const currentFolder = getCurrentFolder();

  if (currentFolder === targetFolder) return filename;
  return "../" + targetFolder + "/" + filename;
}

function rewriteNavLinks(lang) {
	const currentFolder = getCurrentFolder();
	const targetFolder = lang === "es" ? "spanish" : "english";

	document.querySelectorAll("a[href]").forEach(function (link) {
		if (link.closest(".dropdown-menu") || link.closest("#langMenu")) return;
		if (link.classList.contains("no-localize")) return;

		const href = link.getAttribute("href");
		if (
			!href ||
			href.startsWith("#") ||
			href.startsWith("javascript:") ||
			href.startsWith("http") ||
			href.startsWith("mailto:")
		) {
			return;
		}

		const normalizedHref = decodeURIComponent(href).toLowerCase();
		if (
			normalizedHref.includes("data-collection/") ||
			normalizedHref.includes("data collection/")
		) {
			return;
		}

		const cleanPath = href.split("?")[0].split("#")[0];
		const filename = cleanPath.split("/").pop();
		if (!filename || !filename.endsWith(".html")) return;

		const newHref =
			currentFolder === targetFolder
				? filename
				: "../" + targetFolder + "/" + filename;

		link.setAttribute("href", newHref);
	});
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
  }); // <-- 1. closes forEach inside setLanguage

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
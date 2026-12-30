function setLanguage(lang) {
  document.querySelectorAll("[data-en]").forEach(function (el) {
    var text = el.getAttribute("data-" + lang);
    if (!text) return;
    if (el.tagName === "INPUT") {
      el.value = text;
    } else if (el.hasAttribute("placeholder")) {
      el.placeholder = text;
    } else {
      el.textContent = text;
    }
  });

  document.documentElement.lang = lang;
  localStorage.setItem("lang", lang);
}

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("#langMenu a").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      setLanguage(link.dataset.lang);
    });
  });

  setLanguage(localStorage.getItem("lang") || "en");
});

function getActiveLang() {
  const pathLang = window.location.pathname.includes("/spanish/") ? "es" : null;
  return (
    pathLang ||
    document.documentElement.lang ||
    localStorage.getItem("lang") ||
    "en"
  );
}

function getLocalizedHref(href, lang) {
  if (
    !href ||
    href.startsWith("#") ||
    href.startsWith("javascript:") ||
    href.startsWith("http") ||
    href.startsWith("mailto:")
  ) {
    return href;
  }

  if (lang === "es") {
    return href.startsWith("../spanish/")
      ? href
      : "../spanish/" + href.replace(/^(\.\/|\/)/, "");
  }

  return href.replace("../spanish/", "../");
}

document.addEventListener("DOMContentLoaded", function () {
  const lang = getActiveLang();

  // Existing language switcher listeners (supporting both #langMenu and .dropdown-menu)
  document
    .querySelectorAll("#langMenu a, .dropdown-menu a[data-lang]")
    .forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        setLanguage(link.dataset.lang);
      });
    });

  // Rewrite content/nav links, skipping language switcher items
  document.querySelectorAll("a[href]").forEach(function (link) {
    if (link.closest(".dropdown-menu") || link.closest("#langMenu")) return;

    const originalHref = link.getAttribute("href");
    const localizedHref = getLocalizedHref(originalHref, lang);
    if (localizedHref && localizedHref !== originalHref) {
      link.setAttribute("href", localizedHref);
    }
  });

  setLanguage(lang);
});
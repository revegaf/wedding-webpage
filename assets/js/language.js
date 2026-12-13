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

(() => {
  const language = document.documentElement.lang;
  const root = new URL(language === "en" ? "../" : "./", location.href);
  const preference = "portfolio-language";
  const forced = new URLSearchParams(location.search).get("lang");
  let saved;
  try { saved = localStorage.getItem(preference); } catch {}
  const supported = value => value === "ru" || value === "en";
  const browser = /^ru(-|$)/i.test(navigator.language) ? "ru" : "en";
  const target = supported(forced) ? forced :
    language === "en" ? "en" : supported(saved) ? saved : browser;

  function destination(lang) {
    const url = new URL(lang === "en" ? "en/" : "./", root);
    url.search = location.search;
    url.hash = location.hash;
    if (lang === "ru") url.searchParams.set("lang", "ru");
    else url.searchParams.delete("lang");
    const desktop = document.querySelector(".desktop");
    if (desktop) {
      if (desktop.classList.contains("night")) url.searchParams.set("theme", "night");
      else url.searchParams.delete("theme");
      if (desktop.dataset.phone === "home") url.hash = "home";
    }
    return url;
  }

  if (target !== language) {
    location.replace(destination(target));
    return;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const host = document.querySelector(".desktop");
    const picker = document.createElement("div");
    picker.className = "language";
    const caption = language === "ru" ? "Сменить язык" : "Change language";
    picker.innerHTML = `
      <button type="button" class="language-trigger" title="${caption}" aria-label="${caption} · ${language.toUpperCase()}" aria-expanded="false" aria-controls="languages">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 9h18M3 15h18"/></svg>
        ${language.toUpperCase()}
      </button>
      <nav id="languages" aria-label="${caption}" hidden>
        <a lang="ru" hreflang="ru">Русский</a><a lang="en" hreflang="en">English</a>
      </nav>`;
    host.querySelector(".status-bar").after(picker);
    const trigger = picker.querySelector("button");
    const menu = picker.querySelector("nav");
    const options = [...menu.querySelectorAll("a")];
    function refresh() {
      options.forEach(link => { link.href = destination(link.lang); });
    }
    function toggle(open) {
      if (open) refresh();
      trigger.setAttribute("aria-expanded", String(open));
      menu.hidden = !open;
    }
    refresh();
    options.forEach(link => {
      if (language === link.lang) link.setAttribute("aria-current", "true");
      link.addEventListener("click", event => {
        refresh();
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        try { localStorage.setItem(preference, link.lang); } catch {}
        if (language === link.lang) {
          event.preventDefault();
          toggle(false);
          trigger.focus();
        }
      });
    });
    trigger.addEventListener("click", () => toggle(menu.hidden));
    picker.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        toggle(false);
        trigger.focus();
      } else if (["ArrowDown", "ArrowUp"].includes(event.key)) {
        toggle(true);
        const first = event.key === "ArrowDown" ? 0 : 1;
        const index = options.indexOf(document.activeElement);
        options[index < 0 ? first : 1 - index].focus();
      } else return;
      event.stopPropagation();
      event.preventDefault();
    });
    function outside(event) {
      if (!menu.hidden && !picker.contains(event.target)) toggle(false);
    }
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("focusin", outside);
    window.addEventListener("blur", () => toggle(false));
    window.addEventListener("pageshow", () => toggle(false));
  });
})();

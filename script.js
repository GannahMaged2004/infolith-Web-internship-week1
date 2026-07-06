const storageKey = "portfolio-theme";
const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

function setTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";

  toggle?.setAttribute("aria-pressed", String(isDark));
  toggle?.setAttribute("aria-label", isDark ? "Activate light mode" : "Activate dark mode");

  const label = toggle?.querySelector(".theme-toggle__label");
  if (label) {
    label.textContent = isDark ? "Light mode" : "Dark mode";
  }

  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", isDark ? "#11110f" : "#f4efe7");
  }
}

function getInitialTheme() {
  const storedTheme = window.localStorage.getItem(storageKey);
  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return darkQuery.matches ? "dark" : "light";
}

setTheme(getInitialTheme());

toggle?.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  window.localStorage.setItem(storageKey, nextTheme);
  setTheme(nextTheme);
});

darkQuery.addEventListener("change", (event) => {
  const storedTheme = window.localStorage.getItem(storageKey);
  if (storedTheme) {
    return;
  }

  setTheme(event.matches ? "dark" : "light");
});

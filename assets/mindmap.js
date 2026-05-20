// Shared bootstrap: theme toggle (localStorage), reset/expand controls, brief hint chip
(function () {
  const KEY = "mindmap-theme";
  const root = document.documentElement;

  function applyTheme(t) {
    if (t === "dark") root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
  }

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  // Initial theme — prefer saved value, else light
  const saved = localStorage.getItem(KEY);
  if (saved === "dark" || saved === "light") applyTheme(saved);

  function toggleTheme() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(KEY, next);
    const btn = document.getElementById("themeBtn");
    if (btn) btn.textContent = next === "dark" ? "☀" : "☾";
  }

  function showHint(msg, ms) {
    const el = document.getElementById("hint");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showHint._t);
    showHint._t = setTimeout(() => el.classList.remove("show"), ms || 3200);
  }

  document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("themeBtn");
    if (btn) {
      btn.textContent = currentTheme() === "dark" ? "☀" : "☾";
      btn.addEventListener("click", toggleTheme);
    }

    const reset = document.getElementById("resetBtn");
    if (reset) {
      reset.addEventListener("click", function () {
        // markmap-autoloader exposes the instance via mm.fit()
        if (window.markmap && window.markmap.Markmap) {
          const svg = document.querySelector(".mm-wrap svg");
          if (svg && svg.__markmap__) {
            try { svg.__markmap__.fit(); } catch (e) {}
          }
        }
        // Try generic fit on any SVG markmap created
        document.querySelectorAll(".mm-wrap svg").forEach(function (s) {
          const mm = s.__markmap__ || s.markmap;
          if (mm && typeof mm.fit === "function") {
            try { mm.fit(); } catch (e) {}
          }
        });
      });
    }

    // Hint chip on chapter pages
    if (document.querySelector(".mm-wrap")) {
      setTimeout(function () {
        showHint("Tap a node to expand · pinch to zoom · two-finger drag to pan", 4500);
      }, 700);
    }
  });
})();

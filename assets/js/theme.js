/* Author: Nuno Nunes
    Project: CA2 - Reelhouse Cinema
    Dark/light theme switcher
    Module: Web Design and Client-Side Scripting */

/* Header behaviour: theme preference  */

// Use the system preference unless the visitor has saved a theme choice.
let theme = 'light';
if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  theme = 'dark';
}
try {
  const savedTheme = localStorage.getItem('reelhouse-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') theme = savedTheme;
} catch (error) {
  // The header can still work when the browser blocks local storage.
}

document.documentElement.dataset.bsTheme = theme;
document.documentElement.classList.add('js');

// Wait until the header HTML is ready.
document.addEventListener('DOMContentLoaded', function () {
  const themeButton = document.querySelector('.theme-toggle');
  // Describe what clicking the theme button will do for screen reader users.
  function updateThemeLabel() {
    let label = 'Switch to dark mode';
    if (document.documentElement.dataset.bsTheme === 'dark') {
      label = 'Switch to light mode';
    }
    themeButton.setAttribute('aria-label', label);
    themeButton.setAttribute('title', label);
  }

  updateThemeLabel();

  themeButton.addEventListener('click', function () {
    // Enable colour fading only after a click, so the first page load stays instant.
    document.documentElement.classList.add('theme-transition');
    if (document.documentElement.dataset.bsTheme === 'dark') {
      theme = 'light';
    } else {
      theme = 'dark';
    }
    document.documentElement.dataset.bsTheme = theme;
    updateThemeLabel();
    try {
      localStorage.setItem('reelhouse-theme', theme);
    } catch (error) {
      // Switching still works for this visit if saving is unavailable.
    }
  });
});
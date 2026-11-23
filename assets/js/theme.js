/* Header behaviour: theme preference  */
(function () {
  'use strict';

  // Use the system preference unless the visitor has saved a theme choice.
  let theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  try {
    const savedTheme = localStorage.getItem('reelhouse-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') theme = savedTheme;
  } catch (error) {
    // The header can still work when the browser blocks local storage.
  }

  document.documentElement.dataset.bsTheme = theme;
  document.documentElement.classList.add('js');

  // Wait until the header HTML and deferred Bootstrap script are ready.
  document.addEventListener('DOMContentLoaded', function () {
    const themeButton = document.querySelector('.theme-toggle');
    const menuButton = document.querySelector('.navbar-toggler');
    const navigation = document.getElementById('main-navigation');

    // Describe what clicking the theme button will do for screen reader users.
    function updateThemeLabel() {
      const isDark = document.documentElement.dataset.bsTheme === 'dark';
      const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
      themeButton.setAttribute('aria-label', label);
      themeButton.setAttribute('title', label);
    }

    updateThemeLabel();

    themeButton.addEventListener('click', function () {
      theme = document.documentElement.dataset.bsTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.bsTheme = theme;
      updateThemeLabel();
      try {
        localStorage.setItem('reelhouse-theme', theme);
      } catch (error) {
        // Switching still works for this visit if saving is unavailable.
      }
    });
  });
}());
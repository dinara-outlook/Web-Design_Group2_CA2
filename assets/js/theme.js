/* Author: Nuno Nunes
    Project: CA2 - Reelhouse Cinema
    Dark/light theme switcher
    Module: Web Design and Client-Side Scripting */

// Choose the device's preferred theme as the starting point.
let theme = 'light';
if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  theme = 'dark';
}

// Use the visitor's saved choice if available.
try {
  const savedTheme = localStorage.getItem('reelhouse-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') theme = savedTheme;
} catch (error) {
  // Keep the device preference if saved storage is unavailable.
}

// Apply the theme before the page is displayed.
document.documentElement.dataset.bsTheme = theme;
document.documentElement.classList.add('js');

// Set up the theme button after the page loads.
document.addEventListener('DOMContentLoaded', function () {
  const themeButton = document.querySelector('.theme-toggle');

  // Describe the theme the button will switch to.
  function updateThemeLabel() {
    let label = 'Switch to dark mode';
    if (document.documentElement.dataset.bsTheme === 'dark') {
      label = 'Switch to light mode';
    }
    themeButton.setAttribute('aria-label', label);
    themeButton.setAttribute('title', label);
  }

  // Set the initial button label.
  updateThemeLabel();

  // Switch themes when the button is clicked.
  themeButton.addEventListener('click', function () {
    // Animate the colour change.
    document.documentElement.classList.add('theme-transition');

    // Choose the opposite theme.
    if (document.documentElement.dataset.bsTheme === 'dark') {
      theme = 'light';
    } else {
      theme = 'dark';
    }

    // Apply the theme and update the button label.
    document.documentElement.dataset.bsTheme = theme;
    updateThemeLabel();

    // Save the choice for the next visit.
    try {
      localStorage.setItem('reelhouse-theme', theme);
    } catch (error) {
      // The theme still works for this visit.
    }
  });
});

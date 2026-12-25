// The inline script in BaseLayout picks the drink before first paint; this one handles the switch
export function setTheme() {
  const theme = document.documentElement.classList.contains('theme-bourbon') ? 'coffee' : 'bourbon';
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage is blocked: the drink still changes for this visit
  }
  const change = () => window.applyTheme(theme);
  if (document.startViewTransition) document.startViewTransition(change);
  else change();
}

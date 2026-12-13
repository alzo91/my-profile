/**
 * Runs inline in <head> before paint (no theme flash, R-03 AC3).
 * Order: localStorage.theme → prefers-color-scheme → dark.
 * Also marks html[data-js] so reveal animations only hide content when JS runs.
 */
export const THEME_STORAGE_KEY = "theme";

export const themeScript = `(function(){try{var d=document.documentElement;d.setAttribute('data-js','');var s=localStorage.getItem('${THEME_STORAGE_KEY}');var t=s==='light'||s==='dark'?s:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');d.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

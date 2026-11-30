// Alterna el modo oscuro y recuerda la elección (la clase inicial se fija en <head> para evitar parpadeo)
const root = document.documentElement;
document.getElementById("theme-toggle")?.addEventListener("click", () => {
  const dark = root.classList.toggle("dark");
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
});

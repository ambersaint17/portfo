export function flipTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch {}
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#070C24" : "#F3F5FB");
  return next;
}

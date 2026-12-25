// Set both page edges before the app bundle loads.
(() => {
  try {
    const dark = localStorage.dark == null
      ? !!window.FolioAndroid && matchMedia("(prefers-color-scheme: dark)").matches
      : localStorage.dark === "true";
    const black = JSON.parse(localStorage.folioAppearance || "{}").black;
    const color = dark ? (black ? "#000000" : "#1c1c1e") : "#ffffff";
    document.documentElement.style.backgroundColor = color;
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]').content = color;
  } catch {}
})();

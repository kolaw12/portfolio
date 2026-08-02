// No-flash theme script — runs synchronously before first paint
export function ThemeScript() {
    const script = `
    (function() {
      try {
        var stored = localStorage.getItem('mk-theme');
        var system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        var theme = stored || system;
        if (theme === 'light') {
          document.documentElement.classList.add('light');
        }
        document.documentElement.setAttribute('data-theme', theme);
      } catch(e) {}
    })();
  `;

    return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

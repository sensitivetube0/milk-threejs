



// // components/ThemeScript.tsx
// // This component is only rendered once by Next.js in the <head>

export async function ThemeScript() {
  // This script runs BEFORE React hydrates the rest of the app
  const codeToRunBeforeReact = `
    (function() {
      const theme = localStorage.getItem('theme');
      if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    })();
  `;

  return (
    <script
      dangerouslySetInnerHTML={{ __html: codeToRunBeforeReact }}
      // suppressHydrationWarning is necessary here because this script
      // modifies the 'class' attribute of <html> which React also manages
      suppressHydrationWarning
    />
  );
}

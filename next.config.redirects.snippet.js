// Add inside your next.config.js `module.exports = { ... }` so old links keep working:
async redirects() {
  return [
    { source: '/features', destination: '/#features', permanent: true },
    { source: '/recruiters', destination: '/#recruiters', permanent: true },
    { source: '/candidates', destination: '/#candidates', permanent: true },
    { source: '/pricing', destination: '/#pricing', permanent: true },
  ];
},
// And in app/globals.css:  html { scroll-behavior: smooth; }

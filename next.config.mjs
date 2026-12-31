// The app is exported as plain files, so any simple host can serve it.
// On GitHub Pages it lives under /sinhala-maths-app, which the publishing workflow passes as BASE_PATH.
export default {
  output: 'export',
  basePath: process.env.BASE_PATH || '',
  poweredByHeader: false,
}

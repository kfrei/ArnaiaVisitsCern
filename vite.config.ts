import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function parentsHtmlPlugin(): Plugin {
  return {
    name: 'generate-parents-html',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const indexAsset = bundle['index.html']
      if (!indexAsset || indexAsset.type !== 'asset') return

      const parentsTitle = 'Οδηγίες για τους Γονείς — Γυμνάσιο Αρναίας · CERN & Άλπεις 2027'
      const parentsDesc =
        'Απαραίτητα έγγραφα για την εκπαιδευτική αποστολή (3–7 Απριλίου 2027): ΕΚΑΑ (gov.gr), 2 Υπεύθυνες Δηλώσεις γονέων, Διαβατήριο ή Νέα Ταυτότητα Κάρτα & Δήλωση GDPR.'
      const parentsUrl = 'https://arnaiavisitcern.web.app/parents'
      const parentsImage = 'https://arnaiavisitcern.web.app/images/og-parents.jpg'
      const parentsImageAlt =
        'Οδηγίες για τους Γονείς — Εκπαιδευτική Αποστολή Γυμνάσιο Αρναίας · CERN · Γενεύη 2027'

      let html = String(indexAsset.source)
      html = html
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${parentsTitle}</title>`)
        .replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
          `<meta name="description" content="${parentsDesc}" />`
        )
        .replace(
          /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
          `<link rel="canonical" href="${parentsUrl}" />`
        )
        .replace(
          /<link\s+rel="alternate"\s+hreflang="el"\s+href="[^"]*"\s*\/>/,
          `<link rel="alternate" hreflang="el" href="${parentsUrl}" />`
        )
        .replace(
          /<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/>/,
          `<link rel="alternate" hreflang="en" href="${parentsUrl}" />`
        )
        .replace(
          /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:url" content="${parentsUrl}" />`
        )
        .replace(
          /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:title" content="${parentsTitle}" />`
        )
        .replace(
          /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:description" content="${parentsDesc}" />`
        )
        .replace(
          /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:image" content="${parentsImage}" />`
        )
        .replace(
          /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:image:secure_url" content="${parentsImage}" />`
        )
        .replace(
          /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:image:alt" content="${parentsImageAlt}" />`
        )
        .replace(
          /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
          `<meta name="twitter:title" content="${parentsTitle}" />`
        )
        .replace(
          /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
          `<meta name="twitter:description" content="${parentsDesc}" />`
        )
        .replace(
          /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
          `<meta name="twitter:image" content="${parentsImage}" />`
        )

      this.emitFile({
        type: 'asset',
        fileName: 'parents.html',
        source: html,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), parentsHtmlPlugin()],
})

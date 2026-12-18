import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Un sous-dossier de public/bijoux = une bague. Les photos et vidéos déposées dedans s'affichent toutes seules.
const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/bijoux')

export interface Media { src: string; video: boolean }
declare const data: Record<string, Media[]>
export { data }

export default {
  watch: ['../public/bijoux/**/*'],
  load(): Record<string, Media[]> {
    const dossiers = fs.readdirSync(racine, { withFileTypes: true }).filter((d) => d.isDirectory())
    return Object.fromEntries(
      dossiers.map((d) => [
        d.name,
        fs.readdirSync(path.join(racine, d.name))
          .filter((f) => /\.(jpe?g|png|webp|avif|mp4|webm)$/i.test(f))
          .sort((a, b) => a.localeCompare(b, 'fr', { numeric: true }))
          .map((f) => ({
            src: `/bijoux/${d.name}/${encodeURIComponent(f)}`,
            video: /\.(mp4|webm)$/i.test(f)
          }))
      ])
    )
  }
}

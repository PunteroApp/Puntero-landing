// Escribe cada página ya dibujada en su HTML, para que la lea quien no ejecuta JavaScript.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { render } from '../dist-ssr/entry-server.js'

const archivos = ['index.html', 'padel/index.html', 'privacidad/index.html', '404.html']

for (const archivo of archivos) {
    const ruta = new URL(`../dist/${archivo}`, import.meta.url)
    const html = await readFile(ruta, 'utf8')
    const vacio = /<div id="root" data-pagina="(\w+)"><\/div>/
    if (!vacio.test(html)) throw new Error(`${archivo}: no tiene el #root vacío`)
    await writeFile(ruta, html.replace(vacio, (_, pagina) => `<div id="root" data-pagina="${pagina}">${render(pagina)}</div>`))
}
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true })

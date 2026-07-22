// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Deploy de staging en GitHub Pages (github.com/mausawicki7/workfood) — sirve
// desde un subpath, no desde la raíz del dominio. La producción real va a ser
// workfood.com.ar en Vercel (ver CLAUDE.md §4/§8) sin base, así que si algún
// día se saca de GitHub Pages hay que volver a sacar `base` de acá. La barra
// final es obligatoria: sin ella, `import.meta.env.BASE_URL` (usado en
// src/data/site.ts para armar hrefs/src) queda pegado al siguiente segmento
// ("/workfoodcontacto" en vez de "/workfood/contacto").
const base = "/workfood/";

// https://astro.build/config
export default defineConfig({
	site: "https://mausawicki7.github.io",
	base,
	vite: {
		plugins: [tailwindcss()],
	},
	// /nosotros se fusionó en Inicio (ver CLAUDE.md §5) — el dominio ya tiene
	// esa URL indexada hace 20+ años, así que necesita 301, no un 404 mudo.
	// El destino tiene que llevar `base` a mano: Astro no se lo suma solo acá
	// (a diferencia de los links armados con BASE_URL dentro de las páginas).
	redirects: {
		"/nosotros": base,
	},
});

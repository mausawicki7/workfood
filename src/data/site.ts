// Prepende el `base` configurado en astro.config.mjs a rutas internas y a
// assets de public/ — necesario porque en GitHub Pages el sitio no vive en la
// raíz del dominio (https://mausawicki7.github.io/workfood/), y un href/src
// escrito a mano como "/contacto" o "/favicon.svg" ignora el base a menos que
// se arme así. En local (`astro dev`) BASE_URL es "/", así que no cambia nada.
const base = import.meta.env.BASE_URL;
export function url(path: string) {
	if (path === "/") return base;
	return base + path.replace(/^\//, "");
}

// Datos de contacto y navegación global.
export const site = {
	nav: [
		{ label: "Inicio", href: url("/") },
		{ label: "Viandas Empresariales", href: url("/viandas-empresariales") },
		{ label: "Contacto", href: url("/contacto") },
	],
	portalClientesUrl: "https://clientes.workfood.com.ar",
	homefoodUrl: "https://homefood.com.ar",
	whatsappUrl: "https://api.whatsapp.com/send/?phone=5491128368779",
	phoneDisplay: "+54 9 11 2836-8779",
	phoneHref: "tel:+5491128368779",
	email: "info@workfood.com.ar",
	address: "Gral. Juan Lavalle 3781, B1603AUK Villa Martelli, Provincia de Buenos Aires",
	facebook: "https://www.facebook.com/ViandasWork",
	instagram: "https://www.instagram.com/workfood.arg_empresariales/?hl=es",
	linkedin: "https://www.linkedin.com/company/homefood-workfood/home/",
};

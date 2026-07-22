// Testimonios reales, extraídos de la auditoría del sitio actual (CLAUDE.md §2).
// Reutilizados tal cual en Inicio y en Viandas Empresariales. La foto de fondo
// de esta sección es una sola, compartida, puesta a nivel de página (no por
// testimonio) — ver prompts-reviews.md.
export interface Testimonial {
	quote: string;
	author: string;
	detail: string;
}

export const testimonials: Testimonial[] = [
	{
		quote: "Recomiendo totalmente las viandas de Workfood! Una calidad de 10 y comidas variadas. Incluso hay opciones para personas celíacas, hipertensas o con dietas estrictas.",
		author: "Estudio Kohon",
		detail: "35 viandas diarias con postre",
	},
	{
		quote: "Buenas tardes nos parecen muy buenas y ricas las viandas, saludos.",
		author: "Starlight",
		detail: "",
	},
	{
		quote: "De parte de Chocolates Industriales estamos más que conformes con el servicio y con las viandas enviadas.",
		author: "Chocolates Industriales — Susana Blanc",
		detail: "30 viandas diarias hace más de 3 años",
	},
	{
		quote: "El servicio de comedor es bueno, ofrecen variedad de opciones... Son diligentes en la entrega... siempre están dispuestos a colaborar.",
		author: "EVA S.A. — Cascotera Vélez Sarsfield S.A. UT",
		detail: "85 viandas por día de lunes a lunes, con personal propio para servir",
	},
];

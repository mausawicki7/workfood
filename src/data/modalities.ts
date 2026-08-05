// Las 2 modalidades de servicio — fuente única, reutilizada en Inicio
// (StoryGalleryInfo/bloque asimétrico) y en ModalityCompare (Viandas Empresariales).
import type { IconName } from "../components/Icon.astro";

export interface Modality {
	icon: IconName;
	title: string;
	description: string;
	shortDescription: string;
	src?: string;
}

export const modalities: Modality[] = [
	{
		icon: "package",
		title: "Puerta a puerta",
		description:
			"Nos encargamos de llevar tus viandas hasta tu empresa, listas para calentar y disfrutar, en envases individuales con cubiertos, pan y aderezos incluidos.",
		shortDescription:
			"Nos encargamos de llevar tus viandas hasta tu empresa, listas para calentar y disfrutar.",
		src: "/images/viandas-empresariales/modalidad-puerta-a-puerta.webp",
	},
	{
		icon: "chef-hat",
		title: "Asistida",
		description:
			"Una persona de Workfood calienta y sirve personalmente a cada empleado, para un servicio de comedor completo dentro de la oficina.",
		shortDescription: "Una persona de Workfood calienta y sirve personalmente a cada empleado.",
		src: "/images/viandas-empresariales/modalidad-asistida.webp",
	},
];

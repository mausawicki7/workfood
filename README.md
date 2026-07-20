# Workfood — rediseño B2B

Landing institucional de Workfood (viandas empresariales), construida con Astro + Tailwind CSS v4.
Ver `CLAUDE.md` en la raíz para el contexto completo del proyecto (objetivo, stack, arquitectura de páginas, fases).

## Estructura

```text
/
├── public/
├── src/
│   ├── components/   # componentes reutilizables (Icon.astro, etc.)
│   ├── layouts/
│   ├── pages/
│   └── styles/
│       └── global.css   # tokens de diseño portados desde Homefood (color, tipografía, radios, sombras)
└── package.json
```

## Comandos

| Comando            | Acción                                        |
| :------------------ | :--------------------------------------------- |
| `npm install`        | Instala dependencias                           |
| `npm run dev`         | Levanta el servidor local en `localhost:4321`  |
| `npm run build`       | Genera el sitio de producción en `./dist/`     |
| `npm run preview`     | Previsualiza el build antes de deployar        |

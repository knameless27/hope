# DMO Ortho — demo comercial

Demo estática interactiva de gestión administrativa para clínicas odontológicas y consultorios de ortodoncia en Colombia. Incluye datos completamente ficticios para explorar agenda, pacientes, tratamientos, seguimientos y pagos.

> **Demostración únicamente.** No usar para pacientes reales ni guardar información clínica o sensible. Los pagos son registros de ejemplo y no procesan transacciones.

## Funcionalidades

- Dashboard con métricas calculadas, distribución de citas, actividad e ingresos.
- Agenda diaria, semanal, mensual y de lista; crea, edita, cancela y cambia el estado de citas. Valida solapamientos por profesional y jornada de 8:00 a. m. a 6:00 p. m.
- Registro, búsqueda, edición y perfil por pestañas para pacientes ficticios.
- Gestión de tratamientos y controles administrativos.
- Registro de pagos y abonos ficticios, consulta de pendientes y resumen de recaudo.
- Reportes SVG sin librerías, configuración del negocio y profesionales.
- Persistencia por navegador con LocalStorage y restauración a datos iniciales.
- Diseño adaptable y navegación por hash para uso estático.
- Preparación normativa e interoperabilidad con checklist persistente, estados transparentes y fuentes oficiales enlazadas.
- Asistente IA demostrativo basado en reglas locales, resumen inteligente por paciente y sugerencias administrativas revisables.

## Estructura

```text
index.html
assets/css/styles.css
assets/js/data.js       # semilla de datos ficticios
assets/js/storage.js    # persistencia y reinicio
assets/js/app.js        # vistas, navegación e interacciones
.github/workflows/deploy.yml
docs/COMMERCIAL_DEMO.md
docs/PRODUCTION_ROADMAP.md
```

## Ejecutar localmente

Abre `index.html` directamente en un navegador moderno. No hay dependencias, instalación, backend ni proceso de compilación. También puedes servir la carpeta con cualquier servidor estático local. El estado se guarda únicamente en el perfil local del navegador; en modo `file://` depende del comportamiento de LocalStorage de ese navegador.

## Publicar en GitHub Pages

1. Sube el contenido de este repositorio a la rama `main`.
2. En GitHub abre **Settings → Pages** y en **Build and deployment / Source** selecciona **GitHub Actions**.
3. El workflow `.github/workflows/deploy.yml` se ejecutará en cada push a `main`, o manualmente desde **Actions → Deploy DMO Ortho to GitHub Pages → Run workflow**.
4. Espera a que los pasos de publicación terminen correctamente. La URL aparece en el resumen de la ejecución y en **Settings → Pages**.

No requiere secretos ni variables. Los recursos usan rutas relativas, por lo que funcionan en URLs de Pages con subdirectorio. No se configura fallback de rutas SPA: la demo navega con `#hash` y siempre carga desde `index.html`.

## Privacidad y limitaciones

- No hay backend, autenticación, sincronización, aislamiento entre usuarios ni almacenamiento centralizado.
- LocalStorage no debe usarse como protección de datos: cualquiera con acceso al navegador puede ver o borrar el contenido.
- Todos los nombres, documentos y teléfonos son inventados y están marcados como demostrativos.
- No hay historia clínica, diagnósticos, recomendaciones, receta, facturación electrónica, integración bancaria, WhatsApp ni correo externo.
- Los registros hechos en un navegador no aparecen en otro.

Consulta [la guía de demostración comercial](docs/COMMERCIAL_DEMO.md) y [la hoja de ruta de producción](docs/PRODUCTION_ROADMAP.md).

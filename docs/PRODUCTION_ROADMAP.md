# Hoja de ruta hacia un SaaS DMO Ortho

La demo valida una experiencia de producto; no constituye una base de datos clínica ni una instalación lista para producción. La evolución debe pasar por descubrimiento, diseño de seguridad y validación con clínicas antes de cargar datos reales.

## 1. Validar producto y alcance

- Entrevistar clínicas y documentar cómo gestionan agenda, tratamientos administrativos, controles y pagos.
- Validar frecuencia de uso, roles, operación por sede y disposición a pagar.
- Acordar alcance, soporte, condiciones de preventa y métricas de éxito; no anunciar capacidades que aún no estén construidas.

## 2. Arquitectura multi-tenant segura

- Elegir backend, base de datos y alojamiento con operación, copias, monitoreo y recuperación definidos.
- Modelar clínicas/organizaciones y asociar cada registro de negocio a su tenant desde el diseño.
- Aplicar autorización en servidor en cada consulta y mutación; aislar tenant en base de datos y verificarlo con pruebas negativas entre organizaciones.
- Autenticación real, MFA para roles sensibles si corresponde, sesiones seguras, recuperación controlada y permisos por rol/sede.
- Validación de entradas, protección CSRF/XSS/SQLi, rate limits, gestión de secretos fuera del repositorio y registro de auditoría sin datos sensibles innecesarios.
- Reservas atómicas/transaccionales para impedir doble asignación ante solicitudes concurrentes; zonas horarias y reglas de horario explícitas.

## 3. Privacidad y tratamiento de información

- Antes de decidir qué datos almacenar, realizar análisis jurídico y de privacidad aplicable en Colombia, definir finalidad, base legal, roles de responsable/encargado, retención, derechos, contratos y respuesta a incidentes.
- Minimizar datos personales; evitar incluir información clínica en eventos, analítica y logs. Cifrado en tránsito y gestión adecuada de claves y respaldos.
- Definir ambientes separados, datos de prueba sintéticos y un proceso seguro de migración/borrado.
- No presentar DMO como historia clínica ni incorporar funciones clínicas sin alcance, revisión profesional, legal y de seguridad específicos.

## 4. Producto y operación

- Convertir los flujos validados en módulos: agenda, pacientes administrativos, tratamientos/controles, pagos registrados y reportes.
- Catálogos configurables por clínica/sede, límites por plan, onboarding asistido y exportación controlada.
- Integrar WhatsApp, correo, pagos o facturación solo con proveedores autorizados, consentimiento, manejo de errores y explicación clara de estados.
- Definir soporte, disponibilidad, copias/restauración, observabilidad y proceso de incidentes antes de cobrar ampliamente.

## 5. Calidad y despliegue

- Pruebas unitarias y de integración para permisos, aislamiento por tenant, cruces de agenda, zona horaria y pagos parciales.
- Pruebas E2E de flujos por rol, accesibilidad, responsive, carga, recuperación y seguridad.
- CI con análisis estático, dependencias, pruebas y build; CD con aprobaciones por ambiente, migraciones revisables y rollback.
- Revisión independiente de seguridad antes de habilitar datos reales.

## 6. Migración desde esta demo

No importar el LocalStorage del navegador directamente a producción. Sustituir la capa de almacenamiento por API autenticada y validar/importar solo información real recolectada después de acuerdos y controles. Mantener la demo pública aislada, sintética y sin escrituras compartidas en backend.

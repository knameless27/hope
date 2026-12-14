# DMO Ortho — preparación normativa e IA demostrativa

## Alcance

Este documento describe únicamente la preparación mostrada en la demo. No acredita certificación, presentación de declaración, aceptación oficial, cumplimiento legal confirmado ni integración con sistemas externos.

## Fuentes oficiales utilizadas

- Ministerio de Salud y Protección Social, **Resolución 3100 de 2019**: https://www.minsalud.gov.co/Normatividad_Nuevo/Resolución%20No.%203100%20de%202019.pdf
- Función Pública, compendio normativo del sector salud, **Decreto 780 de 2016**: https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=93958
- Sistema Único de Información Normativa, **Ley 1581 de 2012**: https://www.suin-juriscol.gov.co/viewDocument.asp?ruta=Leyes/30025626

Las referencias deben volver a verificarse en cada actualización. La demo no interpreta las normas como obligación confirmada sin asesoría jurídica y técnica aplicable al caso concreto.

## Requisitos pendientes de validación

- Procedimiento vigente, autoridad receptora, alcance y plataforma para la declaración de interoperabilidad.
- Formatos y estructuras técnicas que correspondan a la clínica y su fecha efectiva de aplicación.
- Identificación, validación y publicación de los estándares técnicos vigentes para cada intercambio.
- Procedimiento de aceptación, evidencia oficial, vigencia y condiciones de mantenimiento.
- Responsable institucional, gobierno de datos, roles, retención y respuesta a incidentes.
- Catálogo de servicios y requisitos terminológicos aplicables al contexto real.

Preparar información, cumplir requisitos técnicos, presentar una declaración, obtener aceptación oficial y lograr interoperabilidad real son etapas diferentes.

## Limitaciones de la demo

- Sin backend, autenticación real, API, base de datos o colaboración entre usuarios.
- Sin conexión a sistemas del Ministerio, aseguradoras, IPS, laboratorio o pasarela de pagos.
- Sin inteligencia artificial remota ni claves de API.
- Las respuestas y sugerencias son plantillas locales basadas en datos ficticios.
- LocalStorage no es almacenamiento seguro ni adecuado para datos reales.
- Las sugerencias no diagnostican, no prescriben y no modifican tratamientos.

## Arquitectura futura de IA

La capa actual debe conservarse como motor determinístico de demostración. En producción, el navegador enviaría una solicitud mínima y autorizada a un backend seguro; este autenticará al usuario y clínica, verificará permisos y tenant, recuperará datos permitidos, aplicará filtros de minimización y redactará la solicitud hacia un proveedor de IA. El proveedor nunca recibiría claves desde JavaScript ni acceso directo a la base de datos.

Se recomienda exigir:

1. Respuesta con identificadores de fuente y revisión humana.
2. Registro de auditoría sin almacenar textos sensibles innecesarios.
3. Gestión de consentimiento, residencia, retención y borrado.
4. Pruebas contra alucinaciones, instrucciones, datos cruzados entre clínicas y salida clínica.
5. Modo no disponible cuando no existe información suficiente.

## Backend requerido antes de datos reales

- Identidad, MFA, sesiones, roles y permisos por sede.
- API y base de datos multi-tenant con aislamiento verificable.
- Auditoría, cifrado, respaldos, secretos y recuperación.
- Consentimiento, privacidad, retención y políticas de acceso.
- Validación de datos, integridad referencial y operaciones transaccionales.
- Catálogo institucional aprobado y responsables por registro.
- Integración normativa y técnica únicamente después de validación formal.

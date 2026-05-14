# Documentación Funcional y Modelo Lógico: Rol Administrado

Este documento detalla los módulos, campos y la lógica de negocio correspondiente al rol **Administrado** (Empresas de Transporte / Representantes Legales) dentro de la Plataforma de Habilitación Vehicular de la DRTC. Su propósito es servir como base para el futuro diseño de la Base de Datos (Modelo Entidad-Relación).

---

## 1. Módulo: Dashboard (Inicio)
**Propósito:** Proveer un resumen ejecutivo (KPIs) del estado actual de los trámites del administrado.

### Lógica de Negocio
- Calcula totales contando los registros de la tabla `Expedientes` filtrados por el `ID_Usuario_Administrado`.
- Agrupa por el campo `Estado_Expediente`.

### Entidades/Métricas a extraer:
- **Total de Trámites:** `COUNT(expedientes)` donde `usuario_id = actual`.
- **En Proceso:** `COUNT(expedientes)` donde estado IN (`recepcion_td`, `evaluacion_sdt`, `visto_bueno_dct`, `opinion_legal_oaj`, `firma_digital`).
- **Observados:** `COUNT(expedientes)` donde estado = `observado`.
- **Finalizados:** `COUNT(expedientes)` donde estado = `finalizado`.
- **Notificaciones Recientes:** `SELECT TOP 5` de la tabla `Notificaciones` ordenado por fecha descendente.

---

## 2. Módulo: Nuevo Trámite (Registro de Expediente)
**Propósito:** Interfaz de entrada de datos donde el Administrado inicia una solicitud (Sustitución o Incremento).

### Entidad Principal: `Expedientes`
| Campo Lógico | Tipo de Dato Sugerido | Descripción / Reglas |
| :--- | :--- | :--- |
| `numero_expediente` | VARCHAR (Unique) | Autogenerado (ej. HV-2026-000245). Llave primaria lógica. |
| `tipo_tramite` | ENUM | "Sustitución Vehicular" o "Incremento Vehicular". |
| `empresa_transportista` | VARCHAR / Relación | Razón social de la empresa vinculada. FK a tabla `Empresas`. |
| `ruc` | VARCHAR(11) | 11 dígitos, validación obligatoria. |
| `representante_legal` | VARCHAR | Nombre completo. |
| `dni_representante` | VARCHAR(8) | 8 dígitos, documento de identidad. |
| `celular` | VARCHAR(15) | Número de contacto. |
| `correo` | VARCHAR | Email para notificaciones del sistema. |
| `direccion` | TEXT | Domicilio legal/fiscal. |
| `observacion_inicial` | TEXT | Campo opcional ingresado por el usuario. |
| `fecha_registro` | DATETIME | Timestamp automático de creación. |
| `estado_actual` | ENUM / Relación | Estado inicial: "Recibido_Mesa_Partes". |

### Entidad Secundaria: `Expediente_Vehiculos` (Relación 1 a Muchos)
Un expediente puede incluir múltiples vehículos a dar de alta.
| Campo Lógico | Tipo de Dato Sugerido | Descripción |
| :--- | :--- | :--- |
| `id_expediente` | INT (FK) | Relación a la tabla `Expedientes`. |
| `placa` | VARCHAR(7) | Formato ABC-123. |
| `marca` | VARCHAR | Marca del fabricante. |
| `modelo` | VARCHAR | Modelo del vehículo. |
| `anio_fabricacion` | YEAR / INT | Año de creación. |
| `categoria` | VARCHAR | Clasificación (ej. M2, M3, N1). |
| `nro_motor` | VARCHAR | Serie del motor. |
| `nro_serie_chasis` | VARCHAR | Código de chasis. |

### Entidad Secundaria: `Expediente_Requisitos_TUPA` (Relación 1 a Muchos)
Almacena los metadatos y rutas de los PDFs subidos.
| Campo Lógico | Tipo de Dato Sugerido | Descripción |
| :--- | :--- | :--- |
| `id_expediente` | INT (FK) | Relación a la tabla `Expedientes`. |
| `tipo_documento` | ENUM | "SOAT", "CITV", "Tarjeta_Propiedad", "DNI", "Solicitud", "Voucher". |
| `ruta_archivo_pdf` | VARCHAR | URL o path en el storage (ej. AWS S3 o servidor local). |
| `fecha_subida` | DATETIME | Cuándo se adjuntó. |
| `estado_documento` | ENUM | "Aceptado", "Rechazado", "Pendiente". |

---

## 3. Módulo: Mis Trámites (Bandeja Personal)
**Propósito:** Listado histórico de todos los expedientes del usuario para buscar y ver su estado.

### Lógica de Negocio (Consultas)
- **Filtros necesarios:** Búsqueda por `numero_expediente` (LIKE), filtrado por rango de `fecha_registro` (BETWEEN), y filtrado por `estado_actual` (WHERE).
- **Acciones:** Si `estado_actual == 'observado'`, se habilita el botón de "Subsanar". Siempre está habilitado "Ver Detalle".

---

## 4. Módulo: Seguimiento (Trazabilidad)
**Propósito:** Mostrar el historial de estados de un expediente específico (TimeLine) y las resoluciones finales.

### Entidad: `Historial_Expedientes` (Motor de Workflow)
Para hacer la línea de tiempo real, en lugar de solo guardar el estado actual, se debe guardar un log de cada vez que el expediente cambia de oficina.
| Campo Lógico | Tipo de Dato Sugerido | Descripción |
| :--- | :--- | :--- |
| `id_expediente` | INT (FK) | Expediente rastreado. |
| `id_oficina` | INT (FK) / ENUM | "TD", "SDT", "DCT", "OAJ", "DRTC". |
| `fecha_ingreso` | DATETIME | Cuándo llegó a la oficina. |
| `fecha_salida` | DATETIME | Cuándo salió (NULL si sigue ahí). |
| `estado_paso` | ENUM | "Pendiente", "Aprobado", "Observado". |
| `id_funcionario` | INT (FK) | Empleado que procesó este paso. |
| `comentario_observacion`| TEXT | (Opcional) Motivo si fue rechazado. |

### Lógica de Negocio (Visor de Observaciones)
Si el último registro en el historial tiene `estado_paso = 'Observado'`, la UI muestra el visor rojo con el `comentario_observacion` y permite actualizar la tabla `Expediente_Requisitos_TUPA` reemplazando la `ruta_archivo_pdf` del documento rechazado.

### Lógica de Descargas (TUC y Resolución)
Solo se habilitan si existe un registro de aprobación final en la oficina "DRTC". Estos documentos finales pueden guardarse en una tabla `Documentos_Emitidos`.

---

## 5. Módulo: Notificaciones
**Propósito:** Sistema de alertas para mantener informado al Administrado sin que tenga que revisar el seguimiento constantemente.

### Entidad: `Notificaciones_Sistema`
| Campo Lógico | Tipo de Dato Sugerido | Descripción |
| :--- | :--- | :--- |
| `id_usuario` | INT (FK) | El Administrado que recibe la alerta. |
| `id_expediente` | INT (FK) | Expediente relacionado (opcional). |
| `tipo_notificacion` | ENUM | "Plazo", "Documentacion", "Emision", "Informativa". |
| `titulo` | VARCHAR | Título breve. |
| `mensaje` | TEXT | Detalle de la notificación. |
| `fecha_creacion` | DATETIME | Timestamp. |
| `leida` | BOOLEAN | Para marcar notificaciones no leídas en la UI (el "globo" rojo). |

### Lógica de Eventos (Triggers de la BD/Backend)
- Cuando `estado_paso` pasa a "Observado" -> INSERT a tabla Notificaciones (Tipo: Documentacion).
- Cuando `estado_actual` pasa a "Finalizado" -> INSERT a tabla Notificaciones (Tipo: Emision).
- CRON Job Diario -> Si expediente está observado y pasaron X días -> INSERT a tabla Notificaciones (Tipo: Plazo).

---

## 6. Funcionamiento Técnico (Arquitectura del Frontend y Backend)

### Frontend (Angular 21)
- **Rutas Protegidas (Guards):** El acceso a estas vistas está protegido en el enrutador y en el `MainLayoutComponent` mediante la verificación del rol `ADMINISTRADO` (ej. vía Token JWT).
- **Manejo de Estado (Signals):** Se sugiere usar los **Signals** de Angular (`signal`, `computed`) para variables reactivas globales (como el contador de notificaciones no leídas en la barra lateral o los KPIs en el Dashboard).
- **Carga de Archivos (FormData):** El "Nuevo Trámite" y el botón de "Subsanar" en Seguimiento enviarán `FormData` (en lugar de JSON puro) hacia el backend, dado que implican la subida de archivos binarios (Requisitos TUPA en PDF).

### Backend (Sugerencia de Arquitectura)
- **Controlador de Expedientes (`POST /api/expedientes`):** Debe recibir los datos generales, mapear el array de vehículos, y procesar los PDFs en simultáneo (usando librerías como Multer en Node.js o equivalentes en Python/Java). Transaccionalmente: Crea el Expediente, vincula Vehículos, guarda las rutas de los Requisitos y registra el primer paso (Ingreso a TD) en el `Historial_Expedientes`.
- **Almacenamiento de Documentos (Storage):** Los PDFs no deben ir en BLOB a la base de datos para evitar saturación. Deben guardarse en un FileSystem seguro o Cloud (AWS S3, Azure Blob) y solo almacenar el `ruta_archivo_pdf` en la BD.
- **Motor de Eventos / Cron Jobs:** Un servicio o tarea programada debe escanear la base de datos diariamente. Si un expediente en la tabla `Historial_Expedientes` lleva más de 'X' días en estado "Observado", dispara automáticamente un `INSERT` en la tabla de notificaciones advirtiendo sobre el vencimiento del plazo.

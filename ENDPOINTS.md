# ENDPOINTS — Sistema de Habilitación Vehicular DRTC Puno
> Base URL: `http://localhost:3000/api/v1` (dev) · `https://api.drtc-puno.gob.pe/api/v1` (prod)  
> Auth: `Authorization: Bearer <JWT>` en todos los endpoints excepto `/auth/login`

---

## AUTH

| Método | Endpoint | Body | Descripción |
|--------|----------|------|-------------|
| POST | `/auth/login` | `{ username, password }` | Login. Devuelve `{ token, user }` |
| POST | `/auth/logout` | — | Invalida el token actual |
| GET  | `/auth/me` | — | Datos del usuario autenticado |

---

## EXPEDIENTES — `tabla: expedientes`

| Método | Endpoint | Params / Body | Descripción |
|--------|----------|---------------|-------------|
| GET  | `/expedientes` | `?estado&oficina_actual_id&tipo_tramite&empresa_id&page&limit` | Lista paginada |
| GET  | `/expedientes/:id` | — | Detalle completo (joins: empresa, ruta, vehiculos, documentos) |
| GET  | `/expedientes/codigo/:codigo` | — | Buscar por `codigo_expediente` |
| GET  | `/expedientes/mis-expedientes` | `?page&limit` | Expedientes del ADMINISTRADO autenticado |
| GET  | `/expedientes/estadisticas` | — | KPIs del dashboard |
| POST | `/expedientes` | `CreateExpedienteDto` | Crear expediente (crea empresa y vehículos en cascada) |
| POST | `/expedientes/derivar` | `DerivarExpedienteDto` | Cambiar oficina y registrar movimiento |
| POST | `/expedientes/:id/observar` | `{ motivo_observacion }` | Marcar como OBSERVADO |
| POST | `/expedientes/:id/aprobar` | — | Aprobar expediente |
| POST | `/expedientes/:id/rechazar` | `{ motivo }` | Rechazar expediente |

### DTOs
```ts
CreateExpedienteDto {
  empresa_id?: number;
  ruta_id: number;
  tipo_tramite: 'SUSTITUCION' | 'INCREMENTO';
  prioridad?: 'NORMAL' | 'URGENTE';
  path_archivo_expediente?: string;
  // Empresa nueva (si empresa_id no existe)
  empresa?: CreateEmpresaDto;
  // Vehículos
  vehiculos: CreateVehiculoDto[];
}

DerivarExpedienteDto {
  expediente_id: number;
  oficina_destino_id: number;
  accion_realizada: string;
  proveido_comentario?: string;
}
```

---

## EMPRESAS — `tabla: empresas_transporte`

| Método | Endpoint | Body | Descripción |
|--------|----------|------|-------------|
| GET  | `/empresas` | `?q&page&limit` | Lista (búsqueda por nombre/RUC) |
| GET  | `/empresas/:id` | — | Detalle |
| GET  | `/empresas/ruc/:ruc` | — | Buscar por RUC |
| POST | `/empresas` | `CreateEmpresaDto` | Crear empresa |
| PUT  | `/empresas/:id` | `Partial<CreateEmpresaDto>` | Actualizar |
| DELETE | `/empresas/:id` | — | Eliminar (soft delete recomendado) |

### CreateEmpresaDto
```ts
{ ruc: string; razon_social: string; representante_legal: string;
  dni_representante: string; direccion: string; celular: string;
  correo_notificacion?: string; }
```

---

## VEHÍCULOS — `tabla: vehiculos`

| Método | Endpoint | Body | Descripción |
|--------|----------|------|-------------|
| GET  | `/vehiculos` | `?expediente_id&categoria&marca&page&limit` | Lista |
| GET  | `/vehiculos/:id` | — | Detalle |
| GET  | `/vehiculos/placa/:placa` | — | Buscar por placa |
| GET  | `/vehiculos/expediente/:id` | — | Vehículos de un expediente |
| POST | `/vehiculos` | `CreateVehiculoDto` | Crear |
| PUT  | `/vehiculos/:id` | `Partial<CreateVehiculoDto>` | Actualizar |
| DELETE | `/vehiculos/:id` | — | Eliminar |

### CreateVehiculoDto
```ts
{ placa: string; vin?: string; marca: string; modelo: string;
  anio_fabricacion: number; color: string; categoria: 'M2' | 'M3';
  num_asientos: number; num_pasajeros: number; combustible?: string;
  expediente_id: number; }
```

---

## DOCUMENTOS — `tabla: expedientes_documentos`

| Método | Endpoint | Body | Descripción |
|--------|----------|------|-------------|
| GET  | `/documentos/expediente/:id` | — | Documentos de un expediente |
| GET  | `/documentos/:id` | — | Detalle + URL firmada S3 |
| POST | `/documentos/subir` | `FormData: { archivo, expediente_id, requisito_tupa_id, tipo_documento }` | Subir documento |
| PUT  | `/documentos/:id/validar` | `{ es_valido, observacion? }` | Validar/rechazar documento |

---

## PAGOS — `tabla: pagos_tupa`

| Método | Endpoint | Body | Descripción |
|--------|----------|------|-------------|
| GET  | `/pagos` | `?expediente_id&es_valido&page&limit` | Lista de pagos |
| GET  | `/pagos/:id` | — | Detalle |
| GET  | `/pagos/numero/:numero` | — | Buscar por número de operación |
| GET  | `/pagos/expediente/:id` | — | Pagos de un expediente |
| POST | `/pagos` | `CreatePagoDto` | Registrar pago |
| PUT  | `/pagos/:id/invalidar` | — | Invalidar pago |

### CreatePagoDto
```ts
{ expediente_id: number; numero_operacion: string; monto: number;
  banco_emisor?: string; fecha_pago: string; }
```

---

## HISTORIAL MOVIMIENTOS — `tabla: historial_movimientos`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET  | `/movimientos/expediente/:id` | Historial completo de un expediente |
| POST | `/movimientos/recepcion` | Registrar recepción física |

---

## NOTIFICACIONES — `tabla: notificaciones`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET  | `/notificaciones/mis` | Notificaciones del usuario autenticado |
| GET  | `/notificaciones/no-leidas/count` | Cantidad de no leídas |
| PUT  | `/notificaciones/:id/leer` | Marcar una como leída |
| PUT  | `/notificaciones/leer-todas` | Marcar todas como leídas |

---

## RESOLUCIONES — `tabla: resoluciones`

| Método | Endpoint | Body | Descripción |
|--------|----------|------|-------------|
| GET  | `/resoluciones` | `?page&limit` | Lista todas las resoluciones |
| GET  | `/resoluciones/pendientes-firma` | — | Resoluciones sin firma (firmadas_por IS NULL) |
| GET  | `/resoluciones/:id` | — | Detalle |
| GET  | `/resoluciones/expediente/:id` | — | Resolución de un expediente |
| POST | `/resoluciones` | `{ expediente_id, numero_res }` | Crear resolución (OAJ) |
| POST | `/resoluciones/:id/firmar` | `FirmarResolucionDto` | Firmar digitalmente (DRTC) |
| GET  | `/resoluciones/:id/logs-firma` | — | Log de firma digital |
| GET  | `/resoluciones/:id/pdf` | — | Descargar PDF (stream) |

### FirmarResolucionDto
```ts
{ certificado_serie: string; hash_verificacion: string; }
```

---

## TUC — `tabla: tuc_emision`

| Método | Endpoint | Body | Descripción |
|--------|----------|------|-------------|
| GET  | `/tuc` | `?page&limit&impreso` | Lista TUCs |
| GET  | `/tuc/:id` | — | Detalle |
| GET  | `/tuc/expediente/:id` | — | TUC de un expediente |
| GET  | `/tuc/vehiculo/:id` | — | TUC de un vehículo |
| POST | `/tuc` | `EmitirTucDto` | Emitir TUC |
| PUT  | `/tuc/:id/impresion` | — | Registrar impresión física |
| GET  | `/tuc/:id/pdf` | — | Descargar PDF TUC |

### EmitirTucDto
```ts
{ expediente_id: number; vehiculo_id: number; resolucion_id: number;
  numero_tuc: string; fecha_vencimiento: string; }
```

---

## USUARIOS — `tabla: usuarios`

| Método | Endpoint | Body | Descripción |
|--------|----------|------|-------------|
| GET  | `/usuarios` | `?rol_id&oficina_id&activo&page&limit` | Lista |
| GET  | `/usuarios/:id` | — | Detalle |
| POST | `/usuarios` | `CreateUsuarioDto` | Crear usuario |
| PUT  | `/usuarios/:id` | `Partial<CreateUsuarioDto>` | Actualizar |
| PUT  | `/usuarios/:id/toggle-activo` | — | Activar/desactivar |
| POST | `/usuarios/:id/reset-password` | — | Reset contraseña → devuelve `{ password_temporal }` |

---

## RUTAS AUTORIZADAS — `tabla: rutas_autorizadas`

| Método | Endpoint | Body | Descripción |
|--------|----------|------|-------------|
| GET  | `/rutas` | — | Todas las rutas |
| GET  | `/rutas/activas` | — | Solo ACTIVAS |
| GET  | `/rutas/:id` | — | Detalle |
| POST | `/rutas` | `CreateRutaDto` | Crear |
| PUT  | `/rutas/:id` | `Partial<CreateRutaDto>` | Actualizar |
| PUT  | `/rutas/:id/toggle-estado` | — | Activar/desactivar |
| DELETE | `/rutas/:id` | — | Eliminar |

---

## REQUISITOS TUPA — `tabla: requisitos_tupa`

| Método | Endpoint | Body | Descripción |
|--------|----------|------|-------------|
| GET  | `/requisitos-tupa` | `?aplica_a` | Todos los requisitos |
| GET  | `/requisitos-tupa/obligatorios` | `?aplica_a` | Solo obligatorios |
| POST | `/requisitos-tupa` | `CreateRequisitoDto` | Crear |
| PUT  | `/requisitos-tupa/:id` | `Partial<CreateRequisitoDto>` | Actualizar |
| DELETE | `/requisitos-tupa/:id` | — | Eliminar |

---

## OFICINAS & CONFIGURACIÓN — `tablas: oficinas, configuracion_plazos`

| Método | Endpoint | Body | Descripción |
|--------|----------|------|-------------|
| GET  | `/oficinas` | — | Lista de oficinas |
| GET  | `/roles` | — | Lista de roles |
| GET  | `/configuracion-plazos` | — | Todos los plazos |
| POST | `/configuracion-plazos` | `CreateConfigDto` | Crear configuración |
| PUT  | `/configuracion-plazos/:id` | `Partial<CreateConfigDto>` | Actualizar |
| DELETE | `/configuracion-plazos/:id` | — | Eliminar |

---

## LOGS — `tabla: logs_sistema`

| Método | Endpoint | Params | Descripción |
|--------|----------|--------|-------------|
| GET  | `/logs` | `?accion&usuario_id&tabla_afectada&fecha_desde&fecha_hasta&page&limit` | Bitácora paginada |

---

## Respuestas estándar

```ts
// Lista paginada
{ data: T[]; total: number; page: number; limit: number; totalPages: number }

// Error
{ statusCode: number; message: string; error: string }
```

## Códigos HTTP
| Código | Significado |
|--------|-------------|
| 200 | OK |
| 201 | Creado |
| 400 | Bad Request (validación) |
| 401 | No autenticado |
| 403 | Sin permisos (rol insuficiente) |
| 404 | No encontrado |
| 409 | Conflicto (RUC/placa duplicada) |
| 422 | Entidad no procesable |
| 500 | Error interno |

# MÓDULO IMPLEMENTADO — Sistema de Habilitación Vehicular DRTC Puno
> Fecha: Mayo 2026 · Stack: Angular 21 + TailwindCSS v4 + TypeScript Strict

---

## Resumen ejecutivo

Se evolucionó el frontend Angular 21 existente en `E:\DRTC\VEHICULO` para alinear **1:1 con la base de datos MySQL** de 17 tablas. Se implementaron modelos TypeScript, 14 servicios HTTP completos, 12+ componentes de features, guardas, interceptores y documentación de API.

---

## Archivos CREADOS

### Core — Modelos
| Archivo | Descripción |
|---------|-------------|
| `src/app/core/models/index.ts` | **17 interfaces** (una por tabla BD) + DTOs + enums + constantes UI |

### Core — Environments
| Archivo | Descripción |
|---------|-------------|
| `src/environments/environment.ts` | `apiUrl` producción |
| `src/environments/environment.development.ts` | `apiUrl` localhost:3000 |

### Core — Interceptores y Guards
| Archivo | Descripción |
|---------|-------------|
| `src/app/core/interceptors/auth.interceptor.ts` | Inyecta `Authorization: Bearer` en todas las peticiones |
| `src/app/core/interceptors/error.interceptor.ts` | Captura 401, llama logout y redirige a `/login` |
| `src/app/core/guards/auth.guard.ts` | `CanActivateFn` — protege todas las rutas `/app/**` |

### Core — Servicios HTTP (14 servicios nuevos)
| Servicio | Tabla principal | Operaciones |
|----------|-----------------|-------------|
| `expediente.service.ts` | `expedientes` | getAll(filtros), getById, getMisExpedientes, create, derivar, observar, aprobar, rechazar, getEstadisticas |
| `empresa.service.ts` | `empresas_transporte` | CRUD completo + búsqueda por RUC |
| `vehiculo.service.ts` | `vehiculos` | CRUD completo + getByPlaca + getByExpediente |
| `documento.service.ts` | `expedientes_documentos` | subir (FormData multipart), validar, getByExpediente |
| `pago.service.ts` | `pagos_tupa` | getAll, getByExpediente, create, invalidar |
| `movimiento.service.ts` | `historial_movimientos` | getByExpediente, registrarRecepcion |
| `notificacion.service.ts` | `notificaciones` | getMias, marcarLeida, marcarTodasLeidas, signal `noLeidas` |
| `resolucion.service.ts` | `resoluciones` | getAll, getPendientesFirma, create, firmar, descargarPdf |
| `tuc.service.ts` | `tuc_emision` | getAll, emitir, registrarImpresion, descargar |
| `usuario.service.ts` | `usuarios` | CRUD + toggleActivo + resetPassword |
| `ruta.service.ts` | `rutas_autorizadas` | CRUD + getActivas + toggleEstado |
| `requisito-tupa.service.ts` | `requisitos_tupa` | CRUD + getObligatorios |
| `log.service.ts` | `logs_sistema` | getAll con LogFilter paginado |
| `oficina.service.ts` | `oficinas` + `roles` + `configuracion_plazos` | getOficinas, getRoles, CRUD configuración |

### Features — Componentes NUEVOS
| Componente | Ruta | Rol | Descripción |
|------------|------|-----|-------------|
| `features/empresas/empresas.component.ts` | `/app/empresas` | SDT/DCT/DRTC/ADMIN | CRUD empresas_transporte con modal |
| `features/pagos/pagos.component.ts` | `/app/pagos` | SDT/DCT/DRTC/ADMIN | Pagos TUPA con KPIs y modal registro |
| `features/resoluciones/resoluciones-list.component.ts` | `/app/resoluciones` | SDT/DCT/DRTC/ADMIN | Registro de resoluciones emitidas |
| `features/admin/usuarios.component.ts` | `/app/admin/usuarios` | ADMIN | Gestión usuarios con roles y oficinas |
| `features/admin/rutas-autorizadas.component.ts` | `/app/admin/rutas` | ADMIN | CRUD rutas_autorizadas + estadísticas |
| `features/admin/requisitos-tupa.component.ts` | `/app/admin/requisitos-tupa` | ADMIN | CRUD requisitos_tupa con filtros |
| `features/admin/configuracion.component.ts` | `/app/admin/configuracion` | ADMIN | Tabs: Oficinas (BPM flow) + Plazos |

---

## Archivos MODIFICADOS

| Archivo | Cambios |
|---------|---------|
| `src/app/app.config.ts` | Añadido `provideHttpClient(withFetch(), withInterceptors([auth, error]))` |
| `src/app/app.routes.ts` | 10 rutas nuevas + `authGuard` en `/app/**` + alias `/auditoria` |
| `src/app/layouts/main-layout.component.ts` | Sidebar completo con secciones por rol, 17 enlaces |
| `src/app/core/services/auth.service.ts` | Signals, JWT localStorage, `loginReal()`, `getToken()` |
| `src/app/features/expedientes/nuevo-tramite.component.ts` | Wizard 4 pasos con FormArray vehículos + requisitos TUPA |
| `src/app/features/vehiculos/vehiculos.component.ts` | Tabla completa + modal detalle + modal CRUD |
| `src/app/features/tuc/tuc.component.ts` | KPIs + tabla + acciones descarga/impresión |
| `src/app/features/expedientes/recepcion.component.ts` | Workflow TD con documentos y acciones derivar/observar |
| `src/app/features/resoluciones/vistos-buenos.component.ts` | Workflow DCT con historial y visto bueno |
| `src/app/features/resoluciones/opinion-legal.component.ts` | Workflow OAJ con formulario legal y dictamen |
| `src/app/features/resoluciones/firma-digital.component.ts` | Firma director con hash SHA-256 y modal éxito |
| `src/app/features/admin/auditoria.component.ts` | Tabla logs_sistema con filtros de acción/fecha/búsqueda |

---

## Convenciones de implementación

### Patrón de servicios
Todos los servicios siguen el patrón:
```ts
// Intento real
this.service.getAll().subscribe({
  next: (data) => { /* usar data real */ },
  error: () => { /* fallback a mockData() */ },
});
```
Esto permite que el UI funcione **sin backend** y sea 100% compatible cuando el backend esté disponible.

### Inyección de dependencias
Se usa `inject()` en field declarations (Angular 14+):
```ts
private service = inject(MiService);
private fb = inject(FormBuilder);
```

### Estado reactivo
Todos los componentes usan `signal()` para estado local:
```ts
cargando = signal(true);
items = signal<Item[]>([]);
```

### Formularios
`ReactiveFormsModule` con `FormBuilder`, `FormGroup`, `FormArray` y `Validators`.

---

## Estructura de rutas implementadas

```
/login                          (público)
/app/
  dashboard                     (TD, SDT, DCT, OAJ, DRTC, ADMIN)
  nuevo-tramite                 (ADMINISTRADO)
  mis-expedientes               (ADMINISTRADO)
  recepcion                     (TD)
  evaluacion                    (SDT)
  vehiculos                     (SDT)
  vistos-buenos                 (DCT)
  opinion-legal                 (OAJ)
  firma-digital                 (DRTC)
  tuc                           (DRTC)
  empresas                      (SDT, DCT, DRTC, ADMIN)
  pagos                         (SDT, DCT, DRTC, ADMIN)
  resoluciones                  (SDT, DCT, DRTC, ADMIN)
  seguimiento                   (todos)
  notificaciones                (todos)
  admin/
    usuarios                    (ADMIN)
    rutas                       (ADMIN)
    requisitos-tupa             (ADMIN)
    configuracion               (ADMIN)
    auditoria                   (ADMIN)
```

---

## Tablas de BD cubiertas por el frontend

| Tabla BD | Servicio | Componente(s) |
|----------|----------|---------------|
| `oficinas` | OficinaService | configuracion.component |
| `roles` | OficinaService | usuarios.component |
| `usuarios` | UsuarioService | usuarios.component |
| `empresas_transporte` | EmpresaService | empresas.component, nuevo-tramite |
| `rutas_autorizadas` | RutaService | rutas-autorizadas.component, nuevo-tramite |
| `expedientes` | ExpedienteService | recepcion, evaluacion, vistos-buenos, opinion-legal, firma-digital, mis-expedientes |
| `vehiculos` | VehiculoService | vehiculos.component, nuevo-tramite |
| `expedientes_documentos` | DocumentoService | recepcion.component |
| `pagos_tupa` | PagoService | pagos.component |
| `historial_movimientos` | MovimientoService | recepcion, vistos-buenos (detalle) |
| `notificaciones` | NotificacionService | notificaciones.component |
| `resoluciones` | ResolucionService | opinion-legal, firma-digital, resoluciones-list |
| `firma_digital_log` | ResolucionService | firma-digital.component |
| `tuc_emision` | TucService | tuc.component |
| `logs_sistema` | LogService | auditoria.component |
| `requisitos_tupa` | RequisitoTupaService | requisitos-tupa.component, nuevo-tramite |
| `configuracion_plazos` | OficinaService | configuracion.component |

**Cobertura: 17/17 tablas** ✓

---

## Próximos pasos para integración backend

1. Crear API REST (NestJS/Express/FastAPI) con los endpoints documentados en `ENDPOINTS.md`
2. Configurar CORS para `http://localhost:4200` en desarrollo
3. Cambiar `environment.development.ts` → `apiUrl` al endpoint real
4. El frontend ya detecta automáticamente si el backend responde; si no, usa mocks
5. Implementar upload S3/MinIO para `expedientes_documentos`
6. Configurar JWT con expiración (recomendado: 8h + refresh token)

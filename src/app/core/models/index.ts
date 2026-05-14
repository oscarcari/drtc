// =============================================================
// MODELOS — Contratos Frontend-Backend
// Alineados 1:1 con basedatos.sql
// =============================================================

// ─── ENTIDADES BASE ───────────────────────────────────────────

export interface Oficina {
  id: number;
  nombre_oficina: string;
  codigo_oficina: string; // TD, SDT, DCT, OAJ, DRTC, ADMIN
  orden_flujo: number | null;
}

export interface Rol {
  id: number;
  nombre_rol: string; // ADMIN, TD, SDT, DCT, OAJ, DRTC, ADMINISTRADO
  descripcion?: string;
  permisos?: string[];
}

export interface Usuario {
  id: number;
  nombre_completo: string;
  dni: string; // CHAR(8)
  username: string;
  email?: string | null;
  rol_id: number;
  oficina_id: number | null;
  ultimo_login: string | null;
  activo: boolean;
  rol?: Rol;
  oficina?: Oficina;
}

export interface RequisitoTupa {
  id: number;
  nombre_requisito: string;
  es_obligatorio: boolean;
  descripcion: string | null;
  aplica_a?: 'SUSTITUCION' | 'INCREMENTO' | 'AMBOS';
  orden?: number;
  categoria_vehiculo?: string | null;
  formato_aceptado?: string | null;
}

export interface RutaAutorizada {
  id: number;
  codigo_ruta: string | null;
  nombre_ruta: string | null;
  itinerario: string | null;
  estado_ruta: 'ACTIVA' | 'SUSPENDIDA' | 'INACTIVA';
  distancia_km?: number | null;
  tarifa_referencial?: number | null;
}

export interface ConfiguracionPlazo {
  id: number;
  oficina_id: number;
  tipo_tramite: TipoTramite | 'AMBOS';
  plazo_dias: number;
  alerta_amarilla_dias: number;
  alerta_roja_dias: number;
  oficina?: Oficina;
}

// ─── NÚCLEO DEL NEGOCIO ───────────────────────────────────────

export interface EmpresaTransporte {
  id: number;
  ruc: string; // CHAR(11)
  razon_social: string;
  representante_legal: string | null;
  dni_representante: string | null;
  direccion: string | null;
  celular: string | null;
  correo_notificacion: string | null;
}

export type EstadoExpediente =
  | 'RECIBIDO'
  | 'EN_EVALUACION'
  | 'OBSERVADO'
  | 'PARA_FIRMA'
  | 'FINALIZADO'
  | 'RECHAZADO';

export type TipoTramite = 'SUSTITUCION' | 'INCREMENTO';
export type Prioridad = 'NORMAL' | 'URGENTE';
export type FlagAlerta = 'VERDE' | 'AMARILLO' | 'ROJO';

export interface Expediente {
  id: number;
  codigo_expediente: string;
  empresa_id: number;
  ruta_id: number | null;
  tipo_tramite: TipoTramite;
  estado_actual: EstadoExpediente;
  oficina_actual_id: number | null;
  path_archivo_expediente: string | null;
  prioridad: Prioridad;
  dias_transcurridos: number;
  flag_alerta: FlagAlerta;
  fecha_creacion: string;
  fecha_actualizacion: string;
  fecha_finalizacion: string | null;
  empresa?: EmpresaTransporte;
  ruta?: RutaAutorizada;
  oficina_actual?: Oficina;
}

// ─── ACTIVOS Y DOCUMENTOS ─────────────────────────────────────

export interface Vehiculo {
  id: number;
  expediente_id: number | null;
  placa: string;
  vin: string | null;
  marca: string | null;
  modelo: string | null;
  anio_fabricacion: number | null;
  color: string | null;
  categoria: string; // M2, M3
  num_asientos?: number | null;
  num_pasajeros?: number | null;
  combustible?: string | null;
  expediente?: Expediente;
}

export type EstadoValidacion = 'PENDIENTE' | 'APROBADO' | 'OBSERVADO';

export interface ExpedienteDocumento {
  id: number;
  expediente_id: number;
  requisito_id: number;
  url_archivo: string | null;
  estado_validacion: EstadoValidacion;
  fecha_subida: string;
  usuario_validador_id: number | null;
  requisito?: RequisitoTupa;
  usuario_validador?: Usuario;
}

export interface PagoTupa {
  id: number;
  expediente_id: number;
  numero_operacion: string;
  monto: number;
  banco_emisor: string;
  fecha_pago: string;
  es_valido: boolean;
  fecha_validacion: string;
  expediente?: Expediente;
}

// ─── TRAZABILIDAD BPM ─────────────────────────────────────────

export interface HistorialMovimiento {
  id: number;
  expediente_id: number;
  oficina_origen_id: number;
  oficina_destino_id: number;
  usuario_emisor_id: number;
  usuario_receptor_id: number | null;
  accion_realizada: string;
  proveido_comentario: string | null;
  fecha_salida: string;
  fecha_recepcion: string | null;
  oficina_origen?: Oficina;
  oficina_destino?: Oficina;
  usuario_emisor?: Usuario;
  usuario_receptor?: Usuario;
}

export interface Notificacion {
  id: number;
  usuario_id: number;
  titulo: string;
  mensaje: string;
  link_accion: string | null;
  leido: boolean;
  fecha_notificacion: string;
}

// ─── PRODUCTOS FINALES ────────────────────────────────────────

export interface Resolucion {
  id: number;
  expediente_id: number;
  numero_res: string;
  fecha_emision: string;
  firmado_por: number;
  url_pdf: string | null;
  hash_verificacion: string | null;
  expediente?: Expediente;
  firmante?: Usuario;
}

export interface FirmaDigitalLog {
  id: number;
  resolucion_id: number;
  usuario_id: number;
  certificado_serie: string;
  fecha_firma: string;
  checksum_documento: string;
  resolucion?: Resolucion;
  usuario?: Usuario;
}

export interface TucEmision {
  id: number;
  vehiculo_id: number;
  resolucion_id: number;
  expediente_id: number;
  numero_tuc: string;
  fecha_emision: string;
  fecha_vencimiento: string;
  estado_impresion: boolean;
  fecha_impresion: string | null;
  vehiculo?: Vehiculo;
  resolucion?: Resolucion;
  expediente?: Expediente;
}

export interface LogSistema {
  id: number;
  usuario_id: number;
  ip_address: string | null;
  accion: string;
  timestamp: string;         // fecha y hora del evento
  tabla_afectada: string | null;
  registro_id: number | null;
  detalle: string | null;
  navegador_info?: string | null;
  usuario?: Usuario;
}

// =============================================================
// DTOs — Contratos de Petición al Backend
// =============================================================

export interface LoginDto {
  dni: string;
  password: string;
}

/** Forma exacta que devuelve el backend FastAPI */
export interface BackendUserInfo {
  id: number;
  nombre_completo: string;
  dni: string;
  email: string | null;
  rol: string;           // string plano: "ADMIN", "TD", etc.
  oficina_id: number | null;
  empresa_id: number | null;
}

export interface LoginResponseDto {
  access_token: string;
  token: string;         // alias del access_token que devuelve FastAPI
  token_type: string;
  user: BackendUserInfo;
}

export interface CreateEmpresaDto {
  ruc: string;
  razon_social: string;
  representante_legal?: string;
  dni_representante?: string;
  direccion?: string;
  celular?: string;
  correo_notificacion?: string;
}

export type UpdateEmpresaDto = Partial<CreateEmpresaDto>;

export interface CreateExpedienteDto {
  empresa_id: number;
  ruta_id?: number;
  tipo_tramite: TipoTramite;
  prioridad?: Prioridad;
}

export interface CreateVehiculoDto {
  expediente_id: number;
  placa: string;
  vin?: string;
  marca?: string;
  modelo?: string;
  anio_fabricacion?: number;
  color?: string;
  categoria?: string;
  num_asientos?: number;
  num_pasajeros?: number;
  combustible?: string;
}

export type UpdateVehiculoDto = Partial<CreateVehiculoDto>;

export interface CreateUsuarioDto {
  nombre_completo: string;
  dni: string;
  username: string;
  email?: string;
  password_hash: string;
  rol_id: number;
  oficina_id?: number;
}

export interface UpdateUsuarioDto {
  nombre_completo?: string;
  dni?: string;
  username?: string;
  email?: string;
  rol_id?: number;
  oficina_id?: number;
  activo?: boolean;
}

export interface DerivarExpedienteDto {
  expediente_id: number;
  oficina_destino_id: number;
  accion_realizada: string;
  proveido_comentario?: string;
}

export interface ValidarDocumentoDto {
  estado_validacion: EstadoValidacion;
  comentario?: string;
}

export interface SubirDocumentoDto {
  expediente_id: number;
  requisito_id: number;
  archivo: File;
}

export interface CreatePagoDto {
  expediente_id: number;
  numero_operacion: string;
  monto: number;
  banco_emisor?: string;
  fecha_pago: string;
}

export interface CreateResolucionDto {
  expediente_id: number;
  numero_res: string;
}

export interface FirmarResolucionDto {
  resolucion_id: number;
  certificado_serie: string;
  checksum_documento: string;
}

export interface EmitirTucDto {
  vehiculo_id: number;
  resolucion_id: number;
  expediente_id: number;
  numero_tuc: string;
  fecha_emision: string;
  fecha_vencimiento: string;
}

export interface CreateRutaDto {
  codigo_ruta: string;
  nombre_ruta: string;
  itinerario?: string;
  distancia_km?: number;
  tarifa_referencial?: number;
  estado_ruta?: 'ACTIVA' | 'SUSPENDIDA' | 'INACTIVA';
}

export interface CreateRequisitoTupaDto {
  nombre_requisito: string;
  es_obligatorio?: boolean;
  descripcion?: string;
  aplica_a?: 'SUSTITUCION' | 'INCREMENTO' | 'AMBOS';
  orden?: number;
  categoria_vehiculo?: string;
  formato_aceptado?: string;
}

export interface CreateConfiguracionPlazoDto {
  oficina_id: number;
  tipo_tramite: TipoTramite | 'AMBOS';
  plazo_dias: number;
  alerta_amarilla_dias: number;
  alerta_roja_dias: number;
}

// =============================================================
// WRAPPERS DE API
// =============================================================

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

// =============================================================
// FILTROS DE CONSULTA
// =============================================================

export interface ExpedienteFilter {
  estado?: EstadoExpediente;
  tipo_tramite?: TipoTramite;
  empresa_id?: number;
  oficina_actual_id?: number;
  flag_alerta?: FlagAlerta;
  search?: string;
  page?: number;
  limit?: number;
}

export interface UsuarioFilter {
  rol_id?: number;
  oficina_id?: number;
  activo?: boolean;
  search?: string;
}

export interface LogFilter {
  usuario_id?: number;
  accion?: string;
  tabla_afectada?: string;
  fecha_desde?: string;
  fecha_hasta?: string;
  search?: string;
  page?: number;
  limit?: number;
}

// =============================================================
// TIPOS UTILITARIOS UI
// =============================================================

export const ESTADO_EXPEDIENTE_LABEL: Record<EstadoExpediente, string> = {
  RECIBIDO: 'Recibido',
  EN_EVALUACION: 'En Evaluación',
  OBSERVADO: 'Observado',
  PARA_FIRMA: 'Para Firma',
  FINALIZADO: 'Finalizado',
  RECHAZADO: 'Rechazado',
};

export const ESTADO_EXPEDIENTE_COLOR: Record<EstadoExpediente, string> = {
  RECIBIDO: 'bg-slate-100 text-slate-700',
  EN_EVALUACION: 'bg-sky-100 text-sky-700',
  OBSERVADO: 'bg-amber-100 text-amber-700',
  PARA_FIRMA: 'bg-violet-100 text-violet-700',
  FINALIZADO: 'bg-emerald-100 text-emerald-700',
  RECHAZADO: 'bg-rose-100 text-rose-700',
};

export const FLAG_ALERTA_COLOR: Record<FlagAlerta, string> = {
  VERDE: 'bg-emerald-500',
  AMARILLO: 'bg-amber-400',
  ROJO: 'bg-rose-500',
};

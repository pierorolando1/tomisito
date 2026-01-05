const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Generic fetch wrapper
async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'An error occurred' }));
    throw new Error(error.detail || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// ==================== CLIENTES ====================
export interface Cliente {
  dni_cliente: string;
  nombre: string;
  apellido_materno: string;
  apellido_paterno: string;
  correo: string;
  telefono?: string;
  cv_url?: string;
}

export interface ClienteCreate extends Omit<Cliente, 'dni_cliente'> {
  dni_cliente: string;
}

export interface ClienteUpdate {
  nombre?: string;
  apellido_materno?: string;
  apellido_paterno?: string;
  correo?: string;
  telefono?: string;
  cv_url?: string;
}

export const clientesAPI = {
  list: (skip = 0, limit = 100) =>
    fetchAPI<Cliente[]>(`/clientes/?skip=${skip}&limit=${limit}`),
  get: (dni: string) =>
    fetchAPI<Cliente>(`/clientes/${dni}`),
  create: (data: ClienteCreate) =>
    fetchAPI<Cliente>('/clientes/', { method: 'POST', body: JSON.stringify(data) }),
  update: (dni: string, data: ClienteUpdate) =>
    fetchAPI<Cliente>(`/clientes/${dni}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (dni: string) =>
    fetchAPI<Cliente>(`/clientes/${dni}`, { method: 'DELETE' }),
};

// ==================== EMPRESAS ====================
export interface Empresa {
  ruc_empresa: string;
  nombre: string;
  contacto?: string;
  direccion?: string;
  telefono?: string;
  id_tipo_empresa?: number;
  id_sector_empresa?: number;
}

export interface EmpresaCreate extends Empresa { }

export interface EmpresaUpdate {
  nombre?: string;
  contacto?: string;
  direccion?: string;
  telefono?: string;
  id_tipo_empresa?: number;
  id_sector_empresa?: number;
}

export const empresasAPI = {
  list: (skip = 0, limit = 100) =>
    fetchAPI<Empresa[]>(`/empresas/?skip=${skip}&limit=${limit}`),
  get: (ruc: string) =>
    fetchAPI<Empresa>(`/empresas/${ruc}`),
  create: (data: EmpresaCreate) =>
    fetchAPI<Empresa>('/empresas/', { method: 'POST', body: JSON.stringify(data) }),
  update: (ruc: string, data: EmpresaUpdate) =>
    fetchAPI<Empresa>(`/empresas/${ruc}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (ruc: string) =>
    fetchAPI<Empresa>(`/empresas/${ruc}`, { method: 'DELETE' }),
};

// ==================== SERVICIOS ====================
export interface Servicio {
  id_servicio: number;
  numero?: string;
  duracion?: string;
  id_tipo_servicio?: number;
  ruc_empresa?: string;
}

export interface ServicioCreate {
  numero?: string;
  duracion?: string;
  id_tipo_servicio?: number;
  ruc_empresa?: string;
}

export interface ServicioUpdate extends ServicioCreate { }

export const serviciosAPI = {
  list: (skip = 0, limit = 100) =>
    fetchAPI<Servicio[]>(`/servicios/?skip=${skip}&limit=${limit}`),
  get: (id: number) =>
    fetchAPI<Servicio>(`/servicios/${id}`),
  create: (data: ServicioCreate) =>
    fetchAPI<Servicio>('/servicios/', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: ServicioUpdate) =>
    fetchAPI<Servicio>(`/servicios/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) =>
    fetchAPI<Servicio>(`/servicios/${id}`, { method: 'DELETE' }),
};

// ==================== CONTRATOS ====================
export interface Contrato {
  id_contrato: number;
  dni_cliente: string;
  fecha_inicio: string;
  fecha_fin?: string;
  id_servicio?: number;
}

export interface ContratoCreate {
  dni_cliente: string;
  fecha_inicio: string;
  fecha_fin?: string;
  id_servicio?: number;
}

export interface ContratoUpdate {
  fecha_inicio?: string;
  fecha_fin?: string;
  id_servicio?: number;
}

export const contratosAPI = {
  list: (skip = 0, limit = 100) =>
    fetchAPI<Contrato[]>(`/contratos/?skip=${skip}&limit=${limit}`),
  get: (id: number) =>
    fetchAPI<Contrato>(`/contratos/${id}`),
  getByCliente: (dni: string) =>
    fetchAPI<Contrato[]>(`/contratos/cliente/${dni}`),
  create: (data: ContratoCreate) =>
    fetchAPI<Contrato>('/contratos/', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: ContratoUpdate) =>
    fetchAPI<Contrato>(`/contratos/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) =>
    fetchAPI<Contrato>(`/contratos/${id}`, { method: 'DELETE' }),
};

// ==================== ACTIVIDADES ====================
export interface Actividad {
  id_actividad: number;
  inscripcion?: string;
  fecha_datetime?: string;
  id_tipo_actividad?: number;
  dni_cliente?: string;
}

export interface ActividadCreate {
  inscripcion?: string;
  fecha_datetime?: string;
  id_tipo_actividad?: number;
  dni_cliente?: string;
}

export interface ActividadUpdate extends ActividadCreate { }

export const actividadesAPI = {
  list: (skip = 0, limit = 100) =>
    fetchAPI<Actividad[]>(`/actividades/?skip=${skip}&limit=${limit}`),
  get: (id: number) =>
    fetchAPI<Actividad>(`/actividades/${id}`),
  create: (data: ActividadCreate) =>
    fetchAPI<Actividad>('/actividades/', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: ActividadUpdate) =>
    fetchAPI<Actividad>(`/actividades/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) =>
    fetchAPI<Actividad>(`/actividades/${id}`, { method: 'DELETE' }),
};

// ==================== OFERTAS LABORALES ====================
export interface OfertaLaboral {
  id_oferta: number;
  puesto: string;
  descripcion?: string;
  fecha_publicacion: string;
  ruc_empresa?: string;
  id_sector_laboral?: number;
}

export interface OfertaLaboralCreate {
  puesto: string;
  descripcion?: string;
  fecha_publicacion: string;
  ruc_empresa?: string;
  id_sector_laboral?: number;
}

export interface OfertaLaboralUpdate {
  puesto?: string;
  descripcion?: string;
  fecha_publicacion?: string;
  ruc_empresa?: string;
  id_sector_laboral?: number;
}

export const ofertasAPI = {
  list: (skip = 0, limit = 100) =>
    fetchAPI<OfertaLaboral[]>(`/ofertas/?skip=${skip}&limit=${limit}`),
  get: (id: number) =>
    fetchAPI<OfertaLaboral>(`/ofertas/${id}`),
  getByEmpresa: (ruc: string) =>
    fetchAPI<OfertaLaboral[]>(`/ofertas/empresa/${ruc}`),
  getBySector: (sectorId: number) =>
    fetchAPI<OfertaLaboral[]>(`/ofertas/sector/${sectorId}`),
  create: (data: OfertaLaboralCreate) =>
    fetchAPI<OfertaLaboral>('/ofertas/', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: OfertaLaboralUpdate) =>
    fetchAPI<OfertaLaboral>(`/ofertas/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) =>
    fetchAPI<OfertaLaboral>(`/ofertas/${id}`, { method: 'DELETE' }),
};

// ==================== POSTULACIONES ====================
export interface Postulacion {
  id_postuacion: number;
  dni_cliente: string;
  id_oferta: number;
  fecha_postuacion: string;
  id_estado_postuacion?: number;
}

export interface PostulacionCreate {
  dni_cliente: string;
  id_oferta: number;
  fecha_postuacion: string;
  id_estado_postuacion?: number;
}

export interface PostulacionUpdate {
  fecha_postuacion?: string;
  id_estado_postuacion?: number;
}

export const postulacionesAPI = {
  list: (skip = 0, limit = 100) =>
    fetchAPI<Postulacion[]>(`/postulaciones/?skip=${skip}&limit=${limit}`),
  get: (id: number) =>
    fetchAPI<Postulacion>(`/postulaciones/${id}`),
  getByCliente: (dni: string) =>
    fetchAPI<Postulacion[]>(`/postulaciones/cliente/${dni}`),
  getByOferta: (ofertaId: number) =>
    fetchAPI<Postulacion[]>(`/postulaciones/oferta/${ofertaId}`),
  create: (data: PostulacionCreate) =>
    fetchAPI<Postulacion>('/postulaciones/', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: PostulacionUpdate) =>
    fetchAPI<Postulacion>(`/postulaciones/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) =>
    fetchAPI<Postulacion>(`/postulaciones/${id}`, { method: 'DELETE' }),
};

// ==================== PAGOS ====================
export interface Pago {
  id_pago: number;
  monto: string;
  fecha_datetime?: string;
  id_metodo_pago?: number;
  id_estado_pago?: number;
  dni_cliente?: string;
  id_servicio?: number;
}

export interface PagoCreate {
  monto: number | string;
  fecha_datetime?: string;
  id_metodo_pago?: number;
  id_estado_pago?: number;
  dni_cliente?: string;
  id_servicio?: number;
}

export interface PagoUpdate {
  monto?: number | string;
  fecha_datetime?: string;
  id_metodo_pago?: number;
  id_estado_pago?: number;
  dni_cliente?: string;
  id_servicio?: number;
}

export const pagosAPI = {
  list: (skip = 0, limit = 100) =>
    fetchAPI<Pago[]>(`/pagos/?skip=${skip}&limit=${limit}`),
  get: (id: number) =>
    fetchAPI<Pago>(`/pagos/${id}`),
  create: (data: PagoCreate) =>
    fetchAPI<Pago>('/pagos/', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: PagoUpdate) =>
    fetchAPI<Pago>(`/pagos/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) =>
    fetchAPI<Pago>(`/pagos/${id}`, { method: 'DELETE' }),
};

// ==================== CATÁLOGOS ====================
export interface TipoEmpresa {
  id_tipo_empresa: number;
  nombre: string;
}

export interface TipoServicio {
  id_tipo_servicio: number;
  nombre: string;
}

export interface TipoActividad {
  id_tipo_actividad: number;
  nombre: string;
}

export interface SectorLaboral {
  id_sector_laboral: number;
  nombre: string;
}

export interface MetodoPago {
  id_metodo_pago: number;
  nombre: string;
}

export interface EstadoPago {
  id_estado_pago: number;
  nombre: string;
}

export interface EstadoPostulacion {
  id_estado_postuacion: number;
  nombre: string;
}

export const catalogosAPI = {
  tiposEmpresa: {
    list: (skip = 0, limit = 100) =>
      fetchAPI<TipoEmpresa[]>(`/catalogos/tipos-empresa?skip=${skip}&limit=${limit}`),
    get: (id: number) =>
      fetchAPI<TipoEmpresa>(`/catalogos/tipos-empresa/${id}`),
    create: (nombre: string) =>
      fetchAPI<TipoEmpresa>('/catalogos/tipos-empresa', {
        method: 'POST',
        body: JSON.stringify({ nombre })
      }),
  },
  tiposServicio: {
    list: (skip = 0, limit = 100) =>
      fetchAPI<TipoServicio[]>(`/catalogos/tipos-servicio?skip=${skip}&limit=${limit}`),
    create: (nombre: string) =>
      fetchAPI<TipoServicio>('/catalogos/tipos-servicio', {
        method: 'POST',
        body: JSON.stringify({ nombre })
      }),
  },
  tiposActividad: {
    list: (skip = 0, limit = 100) =>
      fetchAPI<TipoActividad[]>(`/catalogos/tipos-actividad?skip=${skip}&limit=${limit}`),
    create: (nombre: string) =>
      fetchAPI<TipoActividad>('/catalogos/tipos-actividad', {
        method: 'POST',
        body: JSON.stringify({ nombre })
      }),
  },
  sectoresLaborales: {
    list: (skip = 0, limit = 100) =>
      fetchAPI<SectorLaboral[]>(`/catalogos/sectores-laborales?skip=${skip}&limit=${limit}`),
    create: (nombre: string) =>
      fetchAPI<SectorLaboral>('/catalogos/sectores-laborales', {
        method: 'POST',
        body: JSON.stringify({ nombre })
      }),
  },
  metodosPago: {
    list: (skip = 0, limit = 100) =>
      fetchAPI<MetodoPago[]>(`/catalogos/metodos-pago?skip=${skip}&limit=${limit}`),
    create: (nombre: string) =>
      fetchAPI<MetodoPago>('/catalogos/metodos-pago', {
        method: 'POST',
        body: JSON.stringify({ nombre })
      }),
  },
  estadosPago: {
    list: (skip = 0, limit = 100) =>
      fetchAPI<EstadoPago[]>(`/catalogos/estados-pago?skip=${skip}&limit=${limit}`),
    create: (nombre: string) =>
      fetchAPI<EstadoPago>('/catalogos/estados-pago', {
        method: 'POST',
        body: JSON.stringify({ nombre })
      }),
  },
  estadosPostulacion: {
    list: (skip = 0, limit = 100) =>
      fetchAPI<EstadoPostulacion[]>(`/catalogos/estados-postuacion?skip=${skip}&limit=${limit}`),
    create: (nombre: string) =>
      fetchAPI<EstadoPostulacion>('/catalogos/estados-postuacion', {
        method: 'POST',
        body: JSON.stringify({ nombre })
      }),
  },
};

// ==================== INSCRIPCIONES ====================
export interface InscripcionPrograma {
  id_inscripcion: number;
  dni_cliente: string;
  id_servicio: number;
  fecha_inscripcion: string;
}

export interface InscripcionProgramaCreate {
  dni_cliente: string;
  id_servicio: number;
  fecha_inscripcion: string;
}

export interface InscripcionProgramaUpdate {
  fecha_inscripcion?: string;
}

export const inscripcionesAPI = {
  list: (skip = 0, limit = 100) =>
    fetchAPI<InscripcionPrograma[]>(`/inscripciones/?skip=${skip}&limit=${limit}`),
  get: (id: number) =>
    fetchAPI<InscripcionPrograma>(`/inscripciones/${id}`),
  getByCliente: (dni: string) =>
    fetchAPI<InscripcionPrograma[]>(`/inscripciones/cliente/${dni}`),
  getByServicio: (servicioId: number) =>
    fetchAPI<InscripcionPrograma[]>(`/inscripciones/servicio/${servicioId}`),
  create: (data: InscripcionProgramaCreate) =>
    fetchAPI<InscripcionPrograma>('/inscripciones/', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: InscripcionProgramaUpdate) =>
    fetchAPI<InscripcionPrograma>(`/inscripciones/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) =>
    fetchAPI<InscripcionPrograma>(`/inscripciones/${id}`, { method: 'DELETE' }),
};

// ==================== REPORTES (ENRICHED DATA) ====================

export interface PagoDetalle {
  id_pago: number;
  monto: string;
  fecha_datetime?: string;
  dni_cliente?: string;
  cliente_nombre?: string;
  cliente_apellido?: string;
  cliente_correo?: string;
  id_servicio?: number;
  servicio_numero?: string;
  servicio_duracion?: string;
  empresa_ruc?: string;
  empresa_nombre?: string;
  metodo_pago?: string;
  estado_pago?: string;
}

export interface ContratoDetalle {
  id_contrato: number;
  fecha_inicio: string;
  fecha_fin?: string;
  dni_cliente: string;
  cliente_nombre?: string;
  cliente_apellido?: string;
  cliente_correo?: string;
  id_servicio?: number;
  servicio_numero?: string;
  servicio_duracion?: string;
  empresa_ruc?: string;
  empresa_nombre?: string;
}

export interface InscripcionDetalle {
  id_inscripcion: number;
  fecha_inscripcion: string;
  dni_cliente: string;
  cliente_nombre?: string;
  cliente_apellido?: string;
  cliente_correo?: string;
  id_servicio: number;
  servicio_numero?: string;
  servicio_duracion?: string;
  tipo_servicio?: string;
  empresa_ruc?: string;
  empresa_nombre?: string;
}

export interface ActividadDetalle {
  id_actividad: number;
  inscripcion?: string;
  fecha_datetime?: string;
  dni_cliente?: string;
  cliente_nombre?: string;
  cliente_apellido?: string;
  tipo_actividad?: string;
}

export interface PostulacionDetalle {
  id_postuacion: number;
  fecha_postuacion: string;
  dni_cliente: string;
  cliente_nombre?: string;
  cliente_apellido?: string;
  cliente_correo?: string;
  id_oferta: number;
  oferta_puesto?: string;
  oferta_descripcion?: string;
  empresa_ruc?: string;
  empresa_nombre?: string;
  sector_laboral?: string;
  estado_postulacion?: string;
}

export interface ResumenGeneral {
  total_clientes: number;
  total_empresas: number;
  total_servicios: number;
  total_contratos: number;
  total_ofertas: number;
  total_actividades: number;
  total_postulaciones: number;
  total_pagos: number;
  total_inscripciones: number;
  clientes_con_contrato: number;
  clientes_sin_contrato: number;
  clientes_con_pago: number;
  servicios_con_empresa: number;
  monto_total_pagos: string;
  postulaciones_por_estado: Record<string, number>;
}

export const reportesAPI = {
  pagosDetalle: () => fetchAPI<PagoDetalle[]>('/reportes/pagos-detalle'),
  contratosDetalle: () => fetchAPI<ContratoDetalle[]>('/reportes/contratos-detalle'),
  inscripcionesDetalle: () => fetchAPI<InscripcionDetalle[]>('/reportes/inscripciones-detalle'),
  actividadesDetalle: () => fetchAPI<ActividadDetalle[]>('/reportes/actividades-detalle'),
  postulacionesDetalle: () => fetchAPI<PostulacionDetalle[]>('/reportes/postulaciones-detalle'),
  resumen: () => fetchAPI<ResumenGeneral>('/reportes/resumen'),
};

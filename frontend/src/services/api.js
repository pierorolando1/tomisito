const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// Helper function for API calls
async function fetchAPI(endpoint, options = {}) {
    const response = await fetch(`${API_URL}${endpoint}`, {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
        ...options,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Error desconocido' }));
        throw new Error(error.detail || `Error: ${response.status}`);
    }

    return response.json();
}

// ==================== CLIENTES ====================

export const clientesAPI = {
    getAll: () => fetchAPI('/clientes'),
    getOne: (dni) => fetchAPI(`/clientes/${dni}`),
    create: (data) => fetchAPI('/clientes', { method: 'POST', body: JSON.stringify(data) }),
    update: (dni, data) => fetchAPI(`/clientes/${dni}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (dni) => fetchAPI(`/clientes/${dni}`, { method: 'DELETE' }),
};

// ==================== EMPRESAS ====================

export const empresasAPI = {
    getAll: () => fetchAPI('/empresas'),
    getOne: (ruc) => fetchAPI(`/empresas/${ruc}`),
    create: (data) => fetchAPI('/empresas', { method: 'POST', body: JSON.stringify(data) }),
    update: (ruc, data) => fetchAPI(`/empresas/${ruc}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (ruc) => fetchAPI(`/empresas/${ruc}`, { method: 'DELETE' }),
};

// ==================== SERVICIOS ====================

export const serviciosAPI = {
    getAll: () => fetchAPI('/servicios'),
    getOne: (id) => fetchAPI(`/servicios/${id}`),
    create: (data) => fetchAPI('/servicios', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => fetchAPI(`/servicios/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/servicios/${id}`, { method: 'DELETE' }),
};

// ==================== CONTRATOS ====================

export const contratosAPI = {
    getAll: () => fetchAPI('/contratos'),
    getOne: (id) => fetchAPI(`/contratos/${id}`),
    getByCliente: (dniCliente) => fetchAPI(`/contratos/cliente/${dniCliente}`),
    create: (data) => fetchAPI('/contratos', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => fetchAPI(`/contratos/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/contratos/${id}`, { method: 'DELETE' }),
};

// ==================== ACTIVIDADES ====================

export const actividadesAPI = {
    getAll: () => fetchAPI('/actividades'),
    getOne: (id) => fetchAPI(`/actividades/${id}`),
    create: (data) => fetchAPI('/actividades', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => fetchAPI(`/actividades/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/actividades/${id}`, { method: 'DELETE' }),
};

// ==================== OFERTAS LABORALES ====================

export const ofertasAPI = {
    getAll: () => fetchAPI('/ofertas'),
    getOne: (id) => fetchAPI(`/ofertas/${id}`),
    getByEmpresa: (rucEmpresa) => fetchAPI(`/ofertas/empresa/${rucEmpresa}`),
    getBySector: (sectorId) => fetchAPI(`/ofertas/sector/${sectorId}`),
    create: (data) => fetchAPI('/ofertas', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => fetchAPI(`/ofertas/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/ofertas/${id}`, { method: 'DELETE' }),
};

// ==================== POSTULACIONES ====================

export const postulacionesAPI = {
    getAll: () => fetchAPI('/postulaciones'),
    getOne: (id) => fetchAPI(`/postulaciones/${id}`),
    getByCliente: (dniCliente) => fetchAPI(`/postulaciones/cliente/${dniCliente}`),
    getByOferta: (ofertaId) => fetchAPI(`/postulaciones/oferta/${ofertaId}`),
    create: (data) => fetchAPI('/postulaciones', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => fetchAPI(`/postulaciones/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/postulaciones/${id}`, { method: 'DELETE' }),
};

// ==================== PAGOS ====================

export const pagosAPI = {
    getAll: () => fetchAPI('/pagos'),
    getOne: (id) => fetchAPI(`/pagos/${id}`),
    create: (data) => fetchAPI('/pagos', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => fetchAPI(`/pagos/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => fetchAPI(`/pagos/${id}`, { method: 'DELETE' }),
};

// ==================== CATÁLOGOS ====================

export const catalogosAPI = {
    // Tipos de Empresa
    getTiposEmpresa: () => fetchAPI('/catalogos/tipos-empresa'),
    createTipoEmpresa: (data) => fetchAPI('/catalogos/tipos-empresa', { method: 'POST', body: JSON.stringify(data) }),

    // Tipos de Servicio
    getTiposServicio: () => fetchAPI('/catalogos/tipos-servicio'),
    createTipoServicio: (data) => fetchAPI('/catalogos/tipos-servicio', { method: 'POST', body: JSON.stringify(data) }),

    // Tipos de Actividad
    getTiposActividad: () => fetchAPI('/catalogos/tipos-actividad'),
    createTipoActividad: (data) => fetchAPI('/catalogos/tipos-actividad', { method: 'POST', body: JSON.stringify(data) }),

    // Sectores Laborales
    getSectoresLaborales: () => fetchAPI('/catalogos/sectores-laborales'),
    createSectorLaboral: (data) => fetchAPI('/catalogos/sectores-laborales', { method: 'POST', body: JSON.stringify(data) }),

    // Métodos de Pago
    getMetodosPago: () => fetchAPI('/catalogos/metodos-pago'),
    createMetodoPago: (data) => fetchAPI('/catalogos/metodos-pago', { method: 'POST', body: JSON.stringify(data) }),

    // Estados de Pago
    getEstadosPago: () => fetchAPI('/catalogos/estados-pago'),
    createEstadoPago: (data) => fetchAPI('/catalogos/estados-pago', { method: 'POST', body: JSON.stringify(data) }),

    // Estados de Postulación
    getEstadosPostuacion: () => fetchAPI('/catalogos/estados-postuacion'),
    createEstadoPostuacion: (data) => fetchAPI('/catalogos/estados-postuacion', { method: 'POST', body: JSON.stringify(data) }),
};

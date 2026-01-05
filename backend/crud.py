from sqlalchemy.orm import Session
from typing import List, Optional
import models
import schemas

# ==================== CRUD PARA CATÁLOGOS ====================

# Tipo Empresa
def get_tipos_empresa(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.TipoEmpresa).offset(skip).limit(limit).all()

def get_tipo_empresa(db: Session, tipo_id: int):
    return db.query(models.TipoEmpresa).filter(models.TipoEmpresa.id_tipo_empresa == tipo_id).first()

def create_tipo_empresa(db: Session, tipo: schemas.TipoEmpresaCreate):
    db_tipo = models.TipoEmpresa(**tipo.dict())
    db.add(db_tipo)
    db.commit()
    db.refresh(db_tipo)
    return db_tipo

# Tipo Servicio
def get_tipos_servicio(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.TipoServicio).offset(skip).limit(limit).all()

def create_tipo_servicio(db: Session, tipo: schemas.TipoServicioCreate):
    db_tipo = models.TipoServicio(**tipo.dict())
    db.add(db_tipo)
    db.commit()
    db.refresh(db_tipo)
    return db_tipo

# Tipo Actividad
def get_tipos_actividad(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.TipoActividad).offset(skip).limit(limit).all()

def create_tipo_actividad(db: Session, tipo: schemas.TipoActividadCreate):
    db_tipo = models.TipoActividad(**tipo.dict())
    db.add(db_tipo)
    db.commit()
    db.refresh(db_tipo)
    return db_tipo

# Sector Laboral
def get_sectores_laborales(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.SectorLaboral).offset(skip).limit(limit).all()

def create_sector_laboral(db: Session, sector: schemas.SectorLaboralCreate):
    db_sector = models.SectorLaboral(**sector.dict())
    db.add(db_sector)
    db.commit()
    db.refresh(db_sector)
    return db_sector

# Método Pago
def get_metodos_pago(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.MetodoPago).offset(skip).limit(limit).all()

def create_metodo_pago(db: Session, metodo: schemas.MetodoPagoCreate):
    db_metodo = models.MetodoPago(**metodo.dict())
    db.add(db_metodo)
    db.commit()
    db.refresh(db_metodo)
    return db_metodo

# Estado Pago
def get_estados_pago(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.EstadoPago).offset(skip).limit(limit).all()

def create_estado_pago(db: Session, estado: schemas.EstadoPagoCreate):
    db_estado = models.EstadoPago(**estado.dict())
    db.add(db_estado)
    db.commit()
    db.refresh(db_estado)
    return db_estado

# Estado Postulación
def get_estados_postuacion(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.EstadoPostuacion).offset(skip).limit(limit).all()

def create_estado_postuacion(db: Session, estado: schemas.EstadoPostuacionCreate):
    db_estado = models.EstadoPostuacion(**estado.dict())
    db.add(db_estado)
    db.commit()
    db.refresh(db_estado)
    return db_estado


# ==================== CRUD PARA CLIENTES ====================

def get_clientes(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Cliente).offset(skip).limit(limit).all()

def get_cliente(db: Session, dni: str):
    return db.query(models.Cliente).filter(models.Cliente.dni_cliente == dni).first()

def create_cliente(db: Session, cliente: schemas.ClienteCreate):
    db_cliente = models.Cliente(**cliente.dict())
    db.add(db_cliente)
    db.commit()
    db.refresh(db_cliente)
    return db_cliente

def update_cliente(db: Session, dni: str, cliente: schemas.ClienteUpdate):
    db_cliente = get_cliente(db, dni)
    if db_cliente:
        update_data = cliente.dict(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_cliente, key, value)
        db.commit()
        db.refresh(db_cliente)
    return db_cliente

def delete_cliente(db: Session, dni: str):
    db_cliente = get_cliente(db, dni)
    if db_cliente:
        db.delete(db_cliente)
        db.commit()
    return db_cliente


# ==================== CRUD PARA EMPRESAS ====================

def get_empresas(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Empresa).offset(skip).limit(limit).all()

def get_empresa(db: Session, ruc: str):
    return db.query(models.Empresa).filter(models.Empresa.ruc_empresa == ruc).first()

def create_empresa(db: Session, empresa: schemas.EmpresaCreate):
    db_empresa = models.Empresa(**empresa.dict())
    db.add(db_empresa)
    db.commit()
    db.refresh(db_empresa)
    return db_empresa

def update_empresa(db: Session, ruc: str, empresa: schemas.EmpresaUpdate):
    db_empresa = get_empresa(db, ruc)
    if db_empresa:
        update_data = empresa.dict(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_empresa, key, value)
        db.commit()
        db.refresh(db_empresa)
    return db_empresa

def delete_empresa(db: Session, ruc: str):
    db_empresa = get_empresa(db, ruc)
    if db_empresa:
        db.delete(db_empresa)
        db.commit()
    return db_empresa


# ==================== CRUD PARA SERVICIOS ====================

def get_servicios(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Servicio).offset(skip).limit(limit).all()

def get_servicio(db: Session, servicio_id: int):
    return db.query(models.Servicio).filter(models.Servicio.id_servicio == servicio_id).first()

def create_servicio(db: Session, servicio: schemas.ServicioCreate):
    db_servicio = models.Servicio(**servicio.dict())
    db.add(db_servicio)
    db.commit()
    db.refresh(db_servicio)
    return db_servicio

def update_servicio(db: Session, servicio_id: int, servicio: schemas.ServicioUpdate):
    db_servicio = get_servicio(db, servicio_id)
    if db_servicio:
        update_data = servicio.dict(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_servicio, key, value)
        db.commit()
        db.refresh(db_servicio)
    return db_servicio

def delete_servicio(db: Session, servicio_id: int):
    db_servicio = get_servicio(db, servicio_id)
    if db_servicio:
        db.delete(db_servicio)
        db.commit()
    return db_servicio


# ==================== CRUD PARA CONTRATOS ====================

def get_contratos(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Contrato).offset(skip).limit(limit).all()

def get_contrato(db: Session, contrato_id: int):
    return db.query(models.Contrato).filter(models.Contrato.id_contrato == contrato_id).first()

def get_contratos_by_cliente(db: Session, dni_cliente: str):
    return db.query(models.Contrato).filter(models.Contrato.dni_cliente == dni_cliente).all()

def create_contrato(db: Session, contrato: schemas.ContratoCreate):
    db_contrato = models.Contrato(**contrato.dict())
    db.add(db_contrato)
    db.commit()
    db.refresh(db_contrato)
    return db_contrato

def update_contrato(db: Session, contrato_id: int, contrato: schemas.ContratoUpdate):
    db_contrato = get_contrato(db, contrato_id)
    if db_contrato:
        update_data = contrato.dict(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_contrato, key, value)
        db.commit()
        db.refresh(db_contrato)
    return db_contrato

def delete_contrato(db: Session, contrato_id: int):
    db_contrato = get_contrato(db, contrato_id)
    if db_contrato:
        db.delete(db_contrato)
        db.commit()
    return db_contrato


# ==================== CRUD PARA ACTIVIDADES ====================

def get_actividades(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Actividad).offset(skip).limit(limit).all()

def get_actividad(db: Session, actividad_id: int):
    return db.query(models.Actividad).filter(models.Actividad.id_actividad == actividad_id).first()

def create_actividad(db: Session, actividad: schemas.ActividadCreate):
    db_actividad = models.Actividad(**actividad.dict())
    db.add(db_actividad)
    db.commit()
    db.refresh(db_actividad)
    return db_actividad

def update_actividad(db: Session, actividad_id: int, actividad: schemas.ActividadUpdate):
    db_actividad = get_actividad(db, actividad_id)
    if db_actividad:
        update_data = actividad.dict(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_actividad, key, value)
        db.commit()
        db.refresh(db_actividad)
    return db_actividad

def delete_actividad(db: Session, actividad_id: int):
    db_actividad = get_actividad(db, actividad_id)
    if db_actividad:
        db.delete(db_actividad)
        db.commit()
    return db_actividad


# ==================== CRUD PARA OFERTAS LABORALES ====================

def get_ofertas_laborales(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.OfertaLaboral).offset(skip).limit(limit).all()

def get_oferta_laboral(db: Session, oferta_id: int):
    return db.query(models.OfertaLaboral).filter(models.OfertaLaboral.id_oferta == oferta_id).first()

def get_ofertas_by_empresa(db: Session, ruc_empresa: str):
    return db.query(models.OfertaLaboral).filter(models.OfertaLaboral.ruc_empresa == ruc_empresa).all()

def get_ofertas_by_sector(db: Session, sector_id: int):
    return db.query(models.OfertaLaboral).filter(models.OfertaLaboral.id_sector_laboral == sector_id).all()

def create_oferta_laboral(db: Session, oferta: schemas.OfertaLaboralCreate):
    db_oferta = models.OfertaLaboral(**oferta.dict())
    db.add(db_oferta)
    db.commit()
    db.refresh(db_oferta)
    return db_oferta

def update_oferta_laboral(db: Session, oferta_id: int, oferta: schemas.OfertaLaboralUpdate):
    db_oferta = get_oferta_laboral(db, oferta_id)
    if db_oferta:
        update_data = oferta.dict(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_oferta, key, value)
        db.commit()
        db.refresh(db_oferta)
    return db_oferta

def delete_oferta_laboral(db: Session, oferta_id: int):
    db_oferta = get_oferta_laboral(db, oferta_id)
    if db_oferta:
        db.delete(db_oferta)
        db.commit()
    return db_oferta


# ==================== CRUD PARA POSTULACIONES ====================

def get_postulaciones(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Postuacion).offset(skip).limit(limit).all()

def get_postuacion(db: Session, postuacion_id: int):
    return db.query(models.Postuacion).filter(models.Postuacion.id_postuacion == postuacion_id).first()

def get_postulaciones_by_cliente(db: Session, dni_cliente: str):
    return db.query(models.Postuacion).filter(models.Postuacion.dni_cliente == dni_cliente).all()

def get_postulaciones_by_oferta(db: Session, oferta_id: int):
    return db.query(models.Postuacion).filter(models.Postuacion.id_oferta == oferta_id).all()

def create_postuacion(db: Session, postuacion: schemas.PostuacionCreate):
    db_postuacion = models.Postuacion(**postuacion.dict())
    db.add(db_postuacion)
    db.commit()
    db.refresh(db_postuacion)
    return db_postuacion

def update_postuacion(db: Session, postuacion_id: int, postuacion: schemas.PostuacionUpdate):
    db_postuacion = get_postuacion(db, postuacion_id)
    if db_postuacion:
        update_data = postuacion.dict(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_postuacion, key, value)
        db.commit()
        db.refresh(db_postuacion)
    return db_postuacion

def delete_postuacion(db: Session, postuacion_id: int):
    db_postuacion = get_postuacion(db, postuacion_id)
    if db_postuacion:
        db.delete(db_postuacion)
        db.commit()
    return db_postuacion


# ==================== CRUD PARA PAGOS ====================

def get_pagos(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Pago).offset(skip).limit(limit).all()

def get_pago(db: Session, pago_id: int):
    return db.query(models.Pago).filter(models.Pago.id_pago == pago_id).first()

def create_pago(db: Session, pago: schemas.PagoCreate):
    db_pago = models.Pago(**pago.dict())
    db.add(db_pago)
    db.commit()
    db.refresh(db_pago)
    return db_pago

def update_pago(db: Session, pago_id: int, pago: schemas.PagoUpdate):
    db_pago = get_pago(db, pago_id)
    if db_pago:
        update_data = pago.dict(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_pago, key, value)
        db.commit()
        db.refresh(db_pago)
    return db_pago

def delete_pago(db: Session, pago_id: int):
    db_pago = get_pago(db, pago_id)
    if db_pago:
        db.delete(db_pago)
        db.commit()
    return db_pago


# ==================== CRUD PARA INSCRIPCIONES ====================

def get_inscripciones(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.InscripcionPrograma).offset(skip).limit(limit).all()

def get_inscripcion(db: Session, inscripcion_id: int):
    return db.query(models.InscripcionPrograma).filter(models.InscripcionPrograma.id_inscripcion == inscripcion_id).first()

def get_inscripciones_by_cliente(db: Session, dni_cliente: str):
    return db.query(models.InscripcionPrograma).filter(models.InscripcionPrograma.dni_cliente == dni_cliente).all()

def get_inscripciones_by_servicio(db: Session, servicio_id: int):
    return db.query(models.InscripcionPrograma).filter(models.InscripcionPrograma.id_servicio == servicio_id).all()

def create_inscripcion(db: Session, inscripcion: schemas.InscripcionProgramaCreate):
    db_inscripcion = models.InscripcionPrograma(**inscripcion.dict())
    db.add(db_inscripcion)
    db.commit()
    db.refresh(db_inscripcion)
    return db_inscripcion

def update_inscripcion(db: Session, inscripcion_id: int, inscripcion: schemas.InscripcionProgramaUpdate):
    db_inscripcion = get_inscripcion(db, inscripcion_id)
    if db_inscripcion:
        update_data = inscripcion.dict(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_inscripcion, key, value)
        db.commit()
        db.refresh(db_inscripcion)
    return db_inscripcion

def delete_inscripcion(db: Session, inscripcion_id: int):
    db_inscripcion = get_inscripcion(db, inscripcion_id)
    if db_inscripcion:
        db.delete(db_inscripcion)
        db.commit()
    return db_inscripcion


# ==================== HELPER FUNCTIONS FOR AVAILABLE OPTIONS ====================

def get_clientes_without_pago(db: Session):
    """Get clients that don't have a payment yet (for 1:1 relationship)"""
    subquery = db.query(models.Pago.dni_cliente).filter(models.Pago.dni_cliente != None)
    return db.query(models.Cliente).filter(~models.Cliente.dni_cliente.in_(subquery)).all()

def get_servicios_without_pago(db: Session):
    """Get services that don't have a payment yet (for 1:1 relationship)"""
    subquery = db.query(models.Pago.id_servicio).filter(models.Pago.id_servicio != None)
    return db.query(models.Servicio).filter(~models.Servicio.id_servicio.in_(subquery)).all()

def get_clientes_without_contrato(db: Session):
    """Get clients that don't have a contract yet (for 1:1 relationship)"""
    subquery = db.query(models.Contrato.dni_cliente)
    return db.query(models.Cliente).filter(~models.Cliente.dni_cliente.in_(subquery)).all()

def get_empresas_without_servicio(db: Session):
    """Get companies that don't have a service yet (for 1:1 relationship)"""
    subquery = db.query(models.Servicio.ruc_empresa).filter(models.Servicio.ruc_empresa != None)
    return db.query(models.Empresa).filter(~models.Empresa.ruc_empresa.in_(subquery)).all()


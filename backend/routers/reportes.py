from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func, text
from typing import List, Optional
from pydantic import BaseModel
from datetime import date, datetime
from decimal import Decimal

import crud
import models
from database import get_db

router = APIRouter(
    prefix="/reportes",
    tags=["reportes"]
)


# ==================== SCHEMAS DE RESPUESTA ====================

class PagoDetalle(BaseModel):
    id_pago: int
    monto: Decimal
    fecha_datetime: Optional[datetime]
    # Cliente
    dni_cliente: Optional[str]
    cliente_nombre: Optional[str]
    cliente_apellido: Optional[str]
    cliente_correo: Optional[str]
    # Servicio/Programa
    id_servicio: Optional[int]
    servicio_numero: Optional[str]
    servicio_duracion: Optional[str]
    # Empresa (via Servicio)
    empresa_ruc: Optional[str]
    empresa_nombre: Optional[str]
    # Catálogos
    metodo_pago: Optional[str]
    estado_pago: Optional[str]

    class Config:
        from_attributes = True


class ContratoDetalle(BaseModel):
    id_contrato: int
    fecha_inicio: date
    fecha_fin: Optional[date]
    # Cliente
    dni_cliente: str
    cliente_nombre: Optional[str]
    cliente_apellido: Optional[str]
    cliente_correo: Optional[str]
    # Servicio
    id_servicio: Optional[int]
    servicio_numero: Optional[str]
    servicio_duracion: Optional[str]
    # Empresa
    empresa_ruc: Optional[str]
    empresa_nombre: Optional[str]

    class Config:
        from_attributes = True


class InscripcionDetalle(BaseModel):
    id_inscripcion: int
    fecha_inscripcion: date
    # Cliente
    dni_cliente: str
    cliente_nombre: Optional[str]
    cliente_apellido: Optional[str]
    cliente_correo: Optional[str]
    # Servicio/Programa
    id_servicio: int
    servicio_numero: Optional[str]
    servicio_duracion: Optional[str]
    tipo_servicio: Optional[str]
    # Empresa
    empresa_ruc: Optional[str]
    empresa_nombre: Optional[str]

    class Config:
        from_attributes = True


class ActividadDetalle(BaseModel):
    id_actividad: int
    inscripcion: Optional[str]
    fecha_datetime: Optional[datetime]
    # Cliente
    dni_cliente: Optional[str]
    cliente_nombre: Optional[str]
    cliente_apellido: Optional[str]
    # Tipo Actividad
    tipo_actividad: Optional[str]

    class Config:
        from_attributes = True


class PostulacionDetalle(BaseModel):
    id_postuacion: int
    fecha_postuacion: date
    # Cliente
    dni_cliente: str
    cliente_nombre: Optional[str]
    cliente_apellido: Optional[str]
    cliente_correo: Optional[str]
    # Oferta
    id_oferta: int
    oferta_puesto: Optional[str]
    oferta_descripcion: Optional[str]
    # Empresa
    empresa_ruc: Optional[str]
    empresa_nombre: Optional[str]
    # Sector
    sector_laboral: Optional[str]
    # Estado
    estado_postulacion: Optional[str]

    class Config:
        from_attributes = True


class ResumenGeneral(BaseModel):
    total_clientes: int
    total_empresas: int
    total_servicios: int
    total_contratos: int
    total_ofertas: int
    total_actividades: int
    total_postulaciones: int
    total_pagos: int
    total_inscripciones: int
    # Métricas adicionales
    clientes_con_contrato: int
    clientes_sin_contrato: int
    clientes_con_pago: int
    servicios_con_empresa: int
    monto_total_pagos: Decimal
    postulaciones_por_estado: dict


# ==================== ENDPOINTS ====================

@router.get("/pagos-detalle", response_model=List[PagoDetalle])
def get_pagos_detalle(db: Session = Depends(get_db)):
    """
    Obtiene todos los pagos con información completa:
    Cliente + Servicio + Empresa + Método Pago + Estado Pago
    """
    query = text("""
        SELECT 
            p.id_pago,
            p.monto,
            p.fecha_datetime,
            p.dni_cliente,
            c.nombre as cliente_nombre,
            c.apellido_paterno as cliente_apellido,
            c.correo as cliente_correo,
            p.id_servicio,
            s.numero as servicio_numero,
            s.duracion as servicio_duracion,
            e.ruc_empresa as empresa_ruc,
            e.nombre as empresa_nombre,
            mp.nombre as metodo_pago,
            ep.nombre as estado_pago
        FROM pago p
        LEFT JOIN cliente c ON p.dni_cliente = c.dni_cliente
        LEFT JOIN servicio s ON p.id_servicio = s.id_servicio
        LEFT JOIN empresa e ON s.ruc_empresa = e.ruc_empresa
        LEFT JOIN metodo_pago mp ON p.id_metodo_pago = mp.id_metodo_pago
        LEFT JOIN estado_pago ep ON p.id_estado_pago = ep.id_estado_pago
        ORDER BY p.fecha_datetime DESC
    """)
    
    result = db.execute(query)
    pagos = []
    for row in result:
        pagos.append(PagoDetalle(
            id_pago=row.id_pago,
            monto=row.monto,
            fecha_datetime=row.fecha_datetime,
            dni_cliente=row.dni_cliente,
            cliente_nombre=row.cliente_nombre,
            cliente_apellido=row.cliente_apellido,
            cliente_correo=row.cliente_correo,
            id_servicio=row.id_servicio,
            servicio_numero=row.servicio_numero,
            servicio_duracion=row.servicio_duracion,
            empresa_ruc=row.empresa_ruc,
            empresa_nombre=row.empresa_nombre,
            metodo_pago=row.metodo_pago,
            estado_pago=row.estado_pago
        ))
    return pagos


@router.get("/contratos-detalle", response_model=List[ContratoDetalle])
def get_contratos_detalle(db: Session = Depends(get_db)):
    """
    Obtiene todos los contratos con información completa:
    Cliente + Servicio + Empresa
    """
    query = text("""
        SELECT 
            ct.id_contrato,
            ct.fecha_inicio,
            ct.fecha_fin,
            ct.dni_cliente,
            c.nombre as cliente_nombre,
            c.apellido_paterno as cliente_apellido,
            c.correo as cliente_correo,
            ct.id_servicio,
            s.numero as servicio_numero,
            s.duracion as servicio_duracion,
            e.ruc_empresa as empresa_ruc,
            e.nombre as empresa_nombre
        FROM contrato ct
        LEFT JOIN cliente c ON ct.dni_cliente = c.dni_cliente
        LEFT JOIN servicio s ON ct.id_servicio = s.id_servicio
        LEFT JOIN empresa e ON s.ruc_empresa = e.ruc_empresa
        ORDER BY ct.fecha_inicio DESC
    """)
    
    result = db.execute(query)
    contratos = []
    for row in result:
        contratos.append(ContratoDetalle(
            id_contrato=row.id_contrato,
            fecha_inicio=row.fecha_inicio,
            fecha_fin=row.fecha_fin,
            dni_cliente=row.dni_cliente,
            cliente_nombre=row.cliente_nombre,
            cliente_apellido=row.cliente_apellido,
            cliente_correo=row.cliente_correo,
            id_servicio=row.id_servicio,
            servicio_numero=row.servicio_numero,
            servicio_duracion=row.servicio_duracion,
            empresa_ruc=row.empresa_ruc,
            empresa_nombre=row.empresa_nombre
        ))
    return contratos


@router.get("/inscripciones-detalle", response_model=List[InscripcionDetalle])
def get_inscripciones_detalle(db: Session = Depends(get_db)):
    """
    Obtiene todas las inscripciones con información completa:
    Cliente + Servicio/Programa + Empresa + TipoServicio
    """
    query = text("""
        SELECT 
            i.id_inscripcion,
            i.fecha_inscripcion,
            i.dni_cliente,
            c.nombre as cliente_nombre,
            c.apellido_paterno as cliente_apellido,
            c.correo as cliente_correo,
            i.id_servicio,
            s.numero as servicio_numero,
            s.duracion as servicio_duracion,
            ts.nombre as tipo_servicio,
            e.ruc_empresa as empresa_ruc,
            e.nombre as empresa_nombre
        FROM inscripcion_programa i
        LEFT JOIN cliente c ON i.dni_cliente = c.dni_cliente
        LEFT JOIN servicio s ON i.id_servicio = s.id_servicio
        LEFT JOIN tipo_servicio ts ON s.id_tipo_servicio = ts.id_tipo_servicio
        LEFT JOIN empresa e ON s.ruc_empresa = e.ruc_empresa
        ORDER BY i.fecha_inscripcion DESC
    """)
    
    result = db.execute(query)
    inscripciones = []
    for row in result:
        inscripciones.append(InscripcionDetalle(
            id_inscripcion=row.id_inscripcion,
            fecha_inscripcion=row.fecha_inscripcion,
            dni_cliente=row.dni_cliente,
            cliente_nombre=row.cliente_nombre,
            cliente_apellido=row.cliente_apellido,
            cliente_correo=row.cliente_correo,
            id_servicio=row.id_servicio,
            servicio_numero=row.servicio_numero,
            servicio_duracion=row.servicio_duracion,
            tipo_servicio=row.tipo_servicio,
            empresa_ruc=row.empresa_ruc,
            empresa_nombre=row.empresa_nombre
        ))
    return inscripciones


@router.get("/actividades-detalle", response_model=List[ActividadDetalle])
def get_actividades_detalle(db: Session = Depends(get_db)):
    """
    Obtiene todas las actividades con información completa:
    Cliente + TipoActividad
    """
    query = text("""
        SELECT 
            a.id_actividad,
            a.inscripcion,
            a.fecha_datetime,
            a.dni_cliente,
            c.nombre as cliente_nombre,
            c.apellido_paterno as cliente_apellido,
            ta.nombre as tipo_actividad
        FROM actividad a
        LEFT JOIN cliente c ON a.dni_cliente = c.dni_cliente
        LEFT JOIN tipo_actividad ta ON a.id_tipo_actividad = ta.id_tipo_actividad
        ORDER BY a.fecha_datetime DESC
    """)
    
    result = db.execute(query)
    actividades = []
    for row in result:
        actividades.append(ActividadDetalle(
            id_actividad=row.id_actividad,
            inscripcion=row.inscripcion,
            fecha_datetime=row.fecha_datetime,
            dni_cliente=row.dni_cliente,
            cliente_nombre=row.cliente_nombre,
            cliente_apellido=row.cliente_apellido,
            tipo_actividad=row.tipo_actividad
        ))
    return actividades


@router.get("/postulaciones-detalle", response_model=List[PostulacionDetalle])
def get_postulaciones_detalle(db: Session = Depends(get_db)):
    """
    Obtiene todas las postulaciones con información completa:
    Cliente + OfertaLaboral + Empresa + SectorLaboral + EstadoPostulacion
    """
    query = text("""
        SELECT 
            p.id_postuacion,
            p.fecha_postuacion,
            p.dni_cliente,
            c.nombre as cliente_nombre,
            c.apellido_paterno as cliente_apellido,
            c.correo as cliente_correo,
            p.id_oferta,
            o.puesto as oferta_puesto,
            o.descripcion as oferta_descripcion,
            e.ruc_empresa as empresa_ruc,
            e.nombre as empresa_nombre,
            sl.nombre as sector_laboral,
            ep.nombre as estado_postulacion
        FROM postuacion p
        LEFT JOIN cliente c ON p.dni_cliente = c.dni_cliente
        LEFT JOIN oferta_laboral o ON p.id_oferta = o.id_oferta
        LEFT JOIN empresa e ON o.ruc_empresa = e.ruc_empresa
        LEFT JOIN sector_laboral sl ON o.id_sector_laboral = sl.id_sector_laboral
        LEFT JOIN estado_postuacion ep ON p.id_estado_postuacion = ep.id_estado_postuacion
        ORDER BY p.fecha_postuacion DESC
    """)
    
    result = db.execute(query)
    postulaciones = []
    for row in result:
        postulaciones.append(PostulacionDetalle(
            id_postuacion=row.id_postuacion,
            fecha_postuacion=row.fecha_postuacion,
            dni_cliente=row.dni_cliente,
            cliente_nombre=row.cliente_nombre,
            cliente_apellido=row.cliente_apellido,
            cliente_correo=row.cliente_correo,
            id_oferta=row.id_oferta,
            oferta_puesto=row.oferta_puesto,
            oferta_descripcion=row.oferta_descripcion,
            empresa_ruc=row.empresa_ruc,
            empresa_nombre=row.empresa_nombre,
            sector_laboral=row.sector_laboral,
            estado_postulacion=row.estado_postulacion
        ))
    return postulaciones


@router.get("/resumen", response_model=ResumenGeneral)
def get_resumen_general(db: Session = Depends(get_db)):
    """
    Obtiene un resumen general del sistema con estadísticas clave
    """
    # Conteos básicos
    total_clientes = db.query(func.count(models.Cliente.dni_cliente)).scalar() or 0
    total_empresas = db.query(func.count(models.Empresa.ruc_empresa)).scalar() or 0
    total_servicios = db.query(func.count(models.Servicio.id_servicio)).scalar() or 0
    total_contratos = db.query(func.count(models.Contrato.id_contrato)).scalar() or 0
    total_ofertas = db.query(func.count(models.OfertaLaboral.id_oferta)).scalar() or 0
    total_actividades = db.query(func.count(models.Actividad.id_actividad)).scalar() or 0
    total_postulaciones = db.query(func.count(models.Postuacion.id_postuacion)).scalar() or 0
    total_pagos = db.query(func.count(models.Pago.id_pago)).scalar() or 0
    total_inscripciones = db.query(func.count(models.InscripcionPrograma.id_inscripcion)).scalar() or 0
    
    # Métricas de relaciones 1:1
    clientes_con_contrato = db.query(func.count(func.distinct(models.Contrato.dni_cliente))).scalar() or 0
    clientes_sin_contrato = total_clientes - clientes_con_contrato
    clientes_con_pago = db.query(func.count(func.distinct(models.Pago.dni_cliente))).filter(models.Pago.dni_cliente != None).scalar() or 0
    servicios_con_empresa = db.query(func.count(models.Servicio.id_servicio)).filter(models.Servicio.ruc_empresa != None).scalar() or 0
    
    # Monto total de pagos
    monto_total = db.query(func.sum(models.Pago.monto)).scalar() or Decimal("0.00")
    
    # Postulaciones por estado
    estados_query = db.query(
        models.EstadoPostuacion.nombre,
        func.count(models.Postuacion.id_postuacion)
    ).outerjoin(
        models.Postuacion, 
        models.EstadoPostuacion.id_estado_postuacion == models.Postuacion.id_estado_postuacion
    ).group_by(models.EstadoPostuacion.nombre).all()
    
    postulaciones_por_estado = {estado: count for estado, count in estados_query if estado}
    
    return ResumenGeneral(
        total_clientes=total_clientes,
        total_empresas=total_empresas,
        total_servicios=total_servicios,
        total_contratos=total_contratos,
        total_ofertas=total_ofertas,
        total_actividades=total_actividades,
        total_postulaciones=total_postulaciones,
        total_pagos=total_pagos,
        total_inscripciones=total_inscripciones,
        clientes_con_contrato=clientes_con_contrato,
        clientes_sin_contrato=clientes_sin_contrato,
        clientes_con_pago=clientes_con_pago,
        servicios_con_empresa=servicios_con_empresa,
        monto_total_pagos=monto_total,
        postulaciones_por_estado=postulaciones_por_estado
    )

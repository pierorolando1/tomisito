from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import crud
import schemas
from database import get_db

router = APIRouter(prefix="/catalogos", tags=["Catálogos"])

# ==================== TIPOS DE EMPRESA ====================

@router.get("/tipos-empresa", response_model=List[schemas.TipoEmpresa])
def listar_tipos_empresa(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Listar todos los tipos de empresa"""
    return crud.get_tipos_empresa(db, skip=skip, limit=limit)

@router.get("/tipos-empresa/{tipo_id}", response_model=schemas.TipoEmpresa)
def obtener_tipo_empresa(tipo_id: int, db: Session = Depends(get_db)):
    """Obtener un tipo de empresa por ID"""
    db_tipo = crud.get_tipo_empresa(db, tipo_id=tipo_id)
    if db_tipo is None:
        raise HTTPException(status_code=404, detail="Tipo de empresa no encontrado")
    return db_tipo

@router.post("/tipos-empresa", response_model=schemas.TipoEmpresa, status_code=201)
def crear_tipo_empresa(tipo: schemas.TipoEmpresaCreate, db: Session = Depends(get_db)):
    """Crear un nuevo tipo de empresa"""
    return crud.create_tipo_empresa(db=db, tipo=tipo)


# ==================== TIPOS DE SERVICIO ====================

@router.get("/tipos-servicio", response_model=List[schemas.TipoServicio])
def listar_tipos_servicio(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Listar todos los tipos de servicio"""
    return crud.get_tipos_servicio(db, skip=skip, limit=limit)

@router.post("/tipos-servicio", response_model=schemas.TipoServicio, status_code=201)
def crear_tipo_servicio(tipo: schemas.TipoServicioCreate, db: Session = Depends(get_db)):
    """Crear un nuevo tipo de servicio"""
    return crud.create_tipo_servicio(db=db, tipo=tipo)


# ==================== TIPOS DE ACTIVIDAD ====================

@router.get("/tipos-actividad", response_model=List[schemas.TipoActividad])
def listar_tipos_actividad(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Listar todos los tipos de actividad"""
    return crud.get_tipos_actividad(db, skip=skip, limit=limit)

@router.post("/tipos-actividad", response_model=schemas.TipoActividad, status_code=201)
def crear_tipo_actividad(tipo: schemas.TipoActividadCreate, db: Session = Depends(get_db)):
    """Crear un nuevo tipo de actividad"""
    return crud.create_tipo_actividad(db=db, tipo=tipo)


# ==================== SECTORES LABORALES ====================

@router.get("/sectores-laborales", response_model=List[schemas.SectorLaboral])
def listar_sectores_laborales(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Listar todos los sectores laborales"""
    return crud.get_sectores_laborales(db, skip=skip, limit=limit)

@router.post("/sectores-laborales", response_model=schemas.SectorLaboral, status_code=201)
def crear_sector_laboral(sector: schemas.SectorLaboralCreate, db: Session = Depends(get_db)):
    """Crear un nuevo sector laboral"""
    return crud.create_sector_laboral(db=db, sector=sector)


# ==================== MÉTODOS DE PAGO ====================

@router.get("/metodos-pago", response_model=List[schemas.MetodoPago])
def listar_metodos_pago(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Listar todos los métodos de pago"""
    return crud.get_metodos_pago(db, skip=skip, limit=limit)

@router.post("/metodos-pago", response_model=schemas.MetodoPago, status_code=201)
def crear_metodo_pago(metodo: schemas.MetodoPagoCreate, db: Session = Depends(get_db)):
    """Crear un nuevo método de pago"""
    return crud.create_metodo_pago(db=db, metodo=metodo)


# ==================== ESTADOS DE PAGO ====================

@router.get("/estados-pago", response_model=List[schemas.EstadoPago])
def listar_estados_pago(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Listar todos los estados de pago"""
    return crud.get_estados_pago(db, skip=skip, limit=limit)

@router.post("/estados-pago", response_model=schemas.EstadoPago, status_code=201)
def crear_estado_pago(estado: schemas.EstadoPagoCreate, db: Session = Depends(get_db)):
    """Crear un nuevo estado de pago"""
    return crud.create_estado_pago(db=db, estado=estado)


# ==================== ESTADOS DE POSTULACIÓN ====================

@router.get("/estados-postuacion", response_model=List[schemas.EstadoPostuacion])
def listar_estados_postuacion(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Listar todos los estados de postulación"""
    return crud.get_estados_postuacion(db, skip=skip, limit=limit)

@router.post("/estados-postuacion", response_model=schemas.EstadoPostuacion, status_code=201)
def crear_estado_postuacion(estado: schemas.EstadoPostuacionCreate, db: Session = Depends(get_db)):
    """Crear un nuevo estado de postulación"""
    return crud.create_estado_postuacion(db=db, estado=estado)

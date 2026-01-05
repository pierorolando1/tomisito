from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import crud
import schemas
from database import get_db

router = APIRouter(prefix="/servicios", tags=["Servicios"])

@router.get("/", response_model=List[schemas.Servicio])
def listar_servicios(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Listar todos los servicios"""
    return crud.get_servicios(db, skip=skip, limit=limit)

@router.get("/{servicio_id}", response_model=schemas.Servicio)
def obtener_servicio(servicio_id: int, db: Session = Depends(get_db)):
    """Obtener un servicio por ID"""
    db_servicio = crud.get_servicio(db, servicio_id=servicio_id)
    if db_servicio is None:
        raise HTTPException(status_code=404, detail="Servicio no encontrado")
    return db_servicio

@router.post("/", response_model=schemas.Servicio, status_code=201)
def crear_servicio(servicio: schemas.ServicioCreate, db: Session = Depends(get_db)):
    """Crear un nuevo servicio"""
    return crud.create_servicio(db=db, servicio=servicio)

@router.put("/{servicio_id}", response_model=schemas.Servicio)
def actualizar_servicio(servicio_id: int, servicio: schemas.ServicioUpdate, db: Session = Depends(get_db)):
    """Actualizar un servicio existente"""
    db_servicio = crud.update_servicio(db, servicio_id=servicio_id, servicio=servicio)
    if db_servicio is None:
        raise HTTPException(status_code=404, detail="Servicio no encontrado")
    return db_servicio

@router.delete("/{servicio_id}", response_model=schemas.Servicio)
def eliminar_servicio(servicio_id: int, db: Session = Depends(get_db)):
    """Eliminar un servicio"""
    db_servicio = crud.delete_servicio(db, servicio_id=servicio_id)
    if db_servicio is None:
        raise HTTPException(status_code=404, detail="Servicio no encontrado")
    return db_servicio

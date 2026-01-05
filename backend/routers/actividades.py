from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import crud
import schemas
from database import get_db

router = APIRouter(prefix="/actividades", tags=["Actividades"])

@router.get("/", response_model=List[schemas.Actividad])
def listar_actividades(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Listar todas las actividades"""
    return crud.get_actividades(db, skip=skip, limit=limit)

@router.get("/{actividad_id}", response_model=schemas.Actividad)
def obtener_actividad(actividad_id: int, db: Session = Depends(get_db)):
    """Obtener una actividad por ID"""
    db_actividad = crud.get_actividad(db, actividad_id=actividad_id)
    if db_actividad is None:
        raise HTTPException(status_code=404, detail="Actividad no encontrada")
    return db_actividad

@router.post("/", response_model=schemas.Actividad, status_code=201)
def crear_actividad(actividad: schemas.ActividadCreate, db: Session = Depends(get_db)):
    """Crear una nueva actividad"""
    return crud.create_actividad(db=db, actividad=actividad)

@router.put("/{actividad_id}", response_model=schemas.Actividad)
def actualizar_actividad(actividad_id: int, actividad: schemas.ActividadUpdate, db: Session = Depends(get_db)):
    """Actualizar una actividad existente"""
    db_actividad = crud.update_actividad(db, actividad_id=actividad_id, actividad=actividad)
    if db_actividad is None:
        raise HTTPException(status_code=404, detail="Actividad no encontrada")
    return db_actividad

@router.delete("/{actividad_id}", response_model=schemas.Actividad)
def eliminar_actividad(actividad_id: int, db: Session = Depends(get_db)):
    """Eliminar una actividad"""
    db_actividad = crud.delete_actividad(db, actividad_id=actividad_id)
    if db_actividad is None:
        raise HTTPException(status_code=404, detail="Actividad no encontrada")
    return db_actividad

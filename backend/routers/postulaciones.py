from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import crud
import schemas
from database import get_db

router = APIRouter(prefix="/postulaciones", tags=["Postulaciones"])

@router.get("/", response_model=List[schemas.Postuacion])
def listar_postulaciones(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Listar todas las postulaciones"""
    return crud.get_postulaciones(db, skip=skip, limit=limit)

@router.get("/{postuacion_id}", response_model=schemas.Postuacion)
def obtener_postuacion(postuacion_id: int, db: Session = Depends(get_db)):
    """Obtener una postulación por ID"""
    db_postuacion = crud.get_postuacion(db, postuacion_id=postuacion_id)
    if db_postuacion is None:
        raise HTTPException(status_code=404, detail="Postulación no encontrada")
    return db_postuacion

@router.get("/cliente/{dni_cliente}", response_model=List[schemas.Postuacion])
def obtener_postulaciones_por_cliente(dni_cliente: str, db: Session = Depends(get_db)):
    """Obtener todas las postulaciones de un cliente"""
    return crud.get_postulaciones_by_cliente(db, dni_cliente=dni_cliente)

@router.get("/oferta/{oferta_id}", response_model=List[schemas.Postuacion])
def obtener_postulaciones_por_oferta(oferta_id: int, db: Session = Depends(get_db)):
    """Obtener todas las postulaciones de una oferta"""
    return crud.get_postulaciones_by_oferta(db, oferta_id=oferta_id)

@router.post("/", response_model=schemas.Postuacion, status_code=201)
def crear_postuacion(postuacion: schemas.PostuacionCreate, db: Session = Depends(get_db)):
    """Crear una nueva postulación"""
    # Verificar que el cliente existe
    db_cliente = crud.get_cliente(db, dni=postuacion.dni_cliente)
    if not db_cliente:
        raise HTTPException(status_code=404, detail="Cliente no encontrado")
    
    # Verificar que la oferta existe
    db_oferta = crud.get_oferta_laboral(db, oferta_id=postuacion.id_oferta)
    if not db_oferta:
        raise HTTPException(status_code=404, detail="Oferta laboral no encontrada")
    
    return crud.create_postuacion(db=db, postuacion=postuacion)

@router.put("/{postuacion_id}", response_model=schemas.Postuacion)
def actualizar_postuacion(postuacion_id: int, postuacion: schemas.PostuacionUpdate, db: Session = Depends(get_db)):
    """Actualizar una postulación existente"""
    db_postuacion = crud.update_postuacion(db, postuacion_id=postuacion_id, postuacion=postuacion)
    if db_postuacion is None:
        raise HTTPException(status_code=404, detail="Postulación no encontrada")
    return db_postuacion

@router.delete("/{postuacion_id}", response_model=schemas.Postuacion)
def eliminar_postuacion(postuacion_id: int, db: Session = Depends(get_db)):
    """Eliminar una postulación"""
    db_postuacion = crud.delete_postuacion(db, postuacion_id=postuacion_id)
    if db_postuacion is None:
        raise HTTPException(status_code=404, detail="Postulación no encontrada")
    return db_postuacion

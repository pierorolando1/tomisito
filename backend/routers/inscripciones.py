from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

import crud
import schemas
from database import get_db

router = APIRouter(
    prefix="/inscripciones",
    tags=["inscripciones"]
)

@router.get("/", response_model=List[schemas.InscripcionPrograma])
def list_inscripciones(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_inscripciones(db, skip=skip, limit=limit)

@router.get("/{inscripcion_id}", response_model=schemas.InscripcionPrograma)
def get_inscripcion(inscripcion_id: int, db: Session = Depends(get_db)):
    inscripcion = crud.get_inscripcion(db, inscripcion_id)
    if inscripcion is None:
        raise HTTPException(status_code=404, detail="Inscripción no encontrada")
    return inscripcion

@router.get("/cliente/{dni_cliente}", response_model=List[schemas.InscripcionPrograma])
def get_inscripciones_by_cliente(dni_cliente: str, db: Session = Depends(get_db)):
    return crud.get_inscripciones_by_cliente(db, dni_cliente)

@router.get("/servicio/{servicio_id}", response_model=List[schemas.InscripcionPrograma])
def get_inscripciones_by_servicio(servicio_id: int, db: Session = Depends(get_db)):
    return crud.get_inscripciones_by_servicio(db, servicio_id)

@router.post("/", response_model=schemas.InscripcionPrograma)
def create_inscripcion(inscripcion: schemas.InscripcionProgramaCreate, db: Session = Depends(get_db)):
    return crud.create_inscripcion(db, inscripcion)

@router.put("/{inscripcion_id}", response_model=schemas.InscripcionPrograma)
def update_inscripcion(inscripcion_id: int, inscripcion: schemas.InscripcionProgramaUpdate, db: Session = Depends(get_db)):
    db_inscripcion = crud.update_inscripcion(db, inscripcion_id, inscripcion)
    if db_inscripcion is None:
        raise HTTPException(status_code=404, detail="Inscripción no encontrada")
    return db_inscripcion

@router.delete("/{inscripcion_id}", response_model=schemas.InscripcionPrograma)
def delete_inscripcion(inscripcion_id: int, db: Session = Depends(get_db)):
    db_inscripcion = crud.delete_inscripcion(db, inscripcion_id)
    if db_inscripcion is None:
        raise HTTPException(status_code=404, detail="Inscripción no encontrada")
    return db_inscripcion

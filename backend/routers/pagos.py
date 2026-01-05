from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import crud
import schemas
from database import get_db

router = APIRouter(prefix="/pagos", tags=["Pagos"])

@router.get("/", response_model=List[schemas.Pago])
def listar_pagos(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Listar todos los pagos"""
    return crud.get_pagos(db, skip=skip, limit=limit)

@router.get("/{pago_id}", response_model=schemas.Pago)
def obtener_pago(pago_id: int, db: Session = Depends(get_db)):
    """Obtener un pago por ID"""
    db_pago = crud.get_pago(db, pago_id=pago_id)
    if db_pago is None:
        raise HTTPException(status_code=404, detail="Pago no encontrado")
    return db_pago

@router.post("/", response_model=schemas.Pago, status_code=201)
def crear_pago(pago: schemas.PagoCreate, db: Session = Depends(get_db)):
    """Crear un nuevo pago"""
    return crud.create_pago(db=db, pago=pago)

@router.put("/{pago_id}", response_model=schemas.Pago)
def actualizar_pago(pago_id: int, pago: schemas.PagoUpdate, db: Session = Depends(get_db)):
    """Actualizar un pago existente"""
    db_pago = crud.update_pago(db, pago_id=pago_id, pago=pago)
    if db_pago is None:
        raise HTTPException(status_code=404, detail="Pago no encontrado")
    return db_pago

@router.delete("/{pago_id}", response_model=schemas.Pago)
def eliminar_pago(pago_id: int, db: Session = Depends(get_db)):
    """Eliminar un pago"""
    db_pago = crud.delete_pago(db, pago_id=pago_id)
    if db_pago is None:
        raise HTTPException(status_code=404, detail="Pago no encontrado")
    return db_pago

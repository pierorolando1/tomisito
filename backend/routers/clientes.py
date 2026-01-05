from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import crud
import schemas
from database import get_db

router = APIRouter(prefix="/clientes", tags=["Clientes"])

@router.get("/", response_model=List[schemas.Cliente])
def listar_clientes(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Listar todos los clientes"""
    return crud.get_clientes(db, skip=skip, limit=limit)

@router.get("/{dni}", response_model=schemas.Cliente)
def obtener_cliente(dni: str, db: Session = Depends(get_db)):
    """Obtener un cliente por DNI"""
    db_cliente = crud.get_cliente(db, dni=dni)
    if db_cliente is None:
        raise HTTPException(status_code=404, detail="Cliente no encontrado")
    return db_cliente

@router.post("/", response_model=schemas.Cliente, status_code=201)
def crear_cliente(cliente: schemas.ClienteCreate, db: Session = Depends(get_db)):
    """Crear un nuevo cliente"""
    db_cliente = crud.get_cliente(db, dni=cliente.dni_cliente)
    if db_cliente:
        raise HTTPException(status_code=400, detail="Cliente con este DNI ya existe")
    return crud.create_cliente(db=db, cliente=cliente)

@router.put("/{dni}", response_model=schemas.Cliente)
def actualizar_cliente(dni: str, cliente: schemas.ClienteUpdate, db: Session = Depends(get_db)):
    """Actualizar un cliente existente"""
    db_cliente = crud.update_cliente(db, dni=dni, cliente=cliente)
    if db_cliente is None:
        raise HTTPException(status_code=404, detail="Cliente no encontrado")
    return db_cliente

@router.delete("/{dni}", response_model=schemas.Cliente)
def eliminar_cliente(dni: str, db: Session = Depends(get_db)):
    """Eliminar un cliente"""
    db_cliente = crud.delete_cliente(db, dni=dni)
    if db_cliente is None:
        raise HTTPException(status_code=404, detail="Cliente no encontrado")
    return db_cliente

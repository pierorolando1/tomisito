from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import crud
import schemas
from database import get_db

router = APIRouter(prefix="/contratos", tags=["Contratos"])

@router.get("/", response_model=List[schemas.Contrato])
def listar_contratos(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Listar todos los contratos"""
    return crud.get_contratos(db, skip=skip, limit=limit)

@router.get("/{contrato_id}", response_model=schemas.Contrato)
def obtener_contrato(contrato_id: int, db: Session = Depends(get_db)):
    """Obtener un contrato por ID"""
    db_contrato = crud.get_contrato(db, contrato_id=contrato_id)
    if db_contrato is None:
        raise HTTPException(status_code=404, detail="Contrato no encontrado")
    return db_contrato

@router.get("/cliente/{dni_cliente}", response_model=List[schemas.Contrato])
def obtener_contratos_por_cliente(dni_cliente: str, db: Session = Depends(get_db)):
    """Obtener todos los contratos de un cliente"""
    return crud.get_contratos_by_cliente(db, dni_cliente=dni_cliente)

@router.post("/", response_model=schemas.Contrato, status_code=201)
def crear_contrato(contrato: schemas.ContratoCreate, db: Session = Depends(get_db)):
    """Crear un nuevo contrato"""
    # Verificar que el cliente existe
    db_cliente = crud.get_cliente(db, dni=contrato.dni_cliente)
    if not db_cliente:
        raise HTTPException(status_code=404, detail="Cliente no encontrado")
    
    # Verificar que el servicio existe si se proporciona
    if contrato.id_servicio:
        db_servicio = crud.get_servicio(db, servicio_id=contrato.id_servicio)
        if not db_servicio:
            raise HTTPException(status_code=404, detail="Servicio no encontrado")
    
    return crud.create_contrato(db=db, contrato=contrato)

@router.put("/{contrato_id}", response_model=schemas.Contrato)
def actualizar_contrato(contrato_id: int, contrato: schemas.ContratoUpdate, db: Session = Depends(get_db)):
    """Actualizar un contrato existente"""
    db_contrato = crud.update_contrato(db, contrato_id=contrato_id, contrato=contrato)
    if db_contrato is None:
        raise HTTPException(status_code=404, detail="Contrato no encontrado")
    return db_contrato

@router.delete("/{contrato_id}", response_model=schemas.Contrato)
def eliminar_contrato(contrato_id: int, db: Session = Depends(get_db)):
    """Eliminar un contrato"""
    db_contrato = crud.delete_contrato(db, contrato_id=contrato_id)
    if db_contrato is None:
        raise HTTPException(status_code=404, detail="Contrato no encontrado")
    return db_contrato

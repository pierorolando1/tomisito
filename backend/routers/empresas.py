from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import crud
import schemas
from database import get_db

router = APIRouter(prefix="/empresas", tags=["Empresas"])

@router.get("/", response_model=List[schemas.Empresa])
def listar_empresas(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Listar todas las empresas"""
    return crud.get_empresas(db, skip=skip, limit=limit)

@router.get("/{ruc}", response_model=schemas.Empresa)
def obtener_empresa(ruc: str, db: Session = Depends(get_db)):
    """Obtener una empresa por RUC"""
    db_empresa = crud.get_empresa(db, ruc=ruc)
    if db_empresa is None:
        raise HTTPException(status_code=404, detail="Empresa no encontrada")
    return db_empresa

@router.post("/", response_model=schemas.Empresa, status_code=201)
def crear_empresa(empresa: schemas.EmpresaCreate, db: Session = Depends(get_db)):
    """Crear una nueva empresa"""
    db_empresa = crud.get_empresa(db, ruc=empresa.ruc_empresa)
    if db_empresa:
        raise HTTPException(status_code=400, detail="Empresa con este RUC ya existe")
    return crud.create_empresa(db=db, empresa=empresa)

@router.put("/{ruc}", response_model=schemas.Empresa)
def actualizar_empresa(ruc: str, empresa: schemas.EmpresaUpdate, db: Session = Depends(get_db)):
    """Actualizar una empresa existente"""
    db_empresa = crud.update_empresa(db, ruc=ruc, empresa=empresa)
    if db_empresa is None:
        raise HTTPException(status_code=404, detail="Empresa no encontrada")
    return db_empresa

@router.delete("/{ruc}", response_model=schemas.Empresa)
def eliminar_empresa(ruc: str, db: Session = Depends(get_db)):
    """Eliminar una empresa"""
    db_empresa = crud.delete_empresa(db, ruc=ruc)
    if db_empresa is None:
        raise HTTPException(status_code=404, detail="Empresa no encontrada")
    return db_empresa

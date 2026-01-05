from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import crud
import schemas
from database import get_db

router = APIRouter(prefix="/ofertas", tags=["Ofertas Laborales"])

@router.get("/", response_model=List[schemas.OfertaLaboral])
def listar_ofertas(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Listar todas las ofertas laborales"""
    return crud.get_ofertas_laborales(db, skip=skip, limit=limit)

@router.get("/{oferta_id}", response_model=schemas.OfertaLaboral)
def obtener_oferta(oferta_id: int, db: Session = Depends(get_db)):
    """Obtener una oferta laboral por ID"""
    db_oferta = crud.get_oferta_laboral(db, oferta_id=oferta_id)
    if db_oferta is None:
        raise HTTPException(status_code=404, detail="Oferta laboral no encontrada")
    return db_oferta

@router.get("/empresa/{ruc_empresa}", response_model=List[schemas.OfertaLaboral])
def obtener_ofertas_por_empresa(ruc_empresa: str, db: Session = Depends(get_db)):
    """Obtener todas las ofertas de una empresa"""
    return crud.get_ofertas_by_empresa(db, ruc_empresa=ruc_empresa)

@router.get("/sector/{sector_id}", response_model=List[schemas.OfertaLaboral])
def obtener_ofertas_por_sector(sector_id: int, db: Session = Depends(get_db)):
    """Obtener todas las ofertas de un sector laboral"""
    return crud.get_ofertas_by_sector(db, sector_id=sector_id)

@router.post("/", response_model=schemas.OfertaLaboral, status_code=201)
def crear_oferta(oferta: schemas.OfertaLaboralCreate, db: Session = Depends(get_db)):
    """Crear una nueva oferta laboral"""
    # Verificar que la empresa existe si se proporciona
    if oferta.ruc_empresa:
        db_empresa = crud.get_empresa(db, ruc=oferta.ruc_empresa)
        if not db_empresa:
            raise HTTPException(status_code=404, detail="Empresa no encontrada")
    
    return crud.create_oferta_laboral(db=db, oferta=oferta)

@router.put("/{oferta_id}", response_model=schemas.OfertaLaboral)
def actualizar_oferta(oferta_id: int, oferta: schemas.OfertaLaboralUpdate, db: Session = Depends(get_db)):
    """Actualizar una oferta laboral existente"""
    db_oferta = crud.update_oferta_laboral(db, oferta_id=oferta_id, oferta=oferta)
    if db_oferta is None:
        raise HTTPException(status_code=404, detail="Oferta laboral no encontrada")
    return db_oferta

@router.delete("/{oferta_id}", response_model=schemas.OfertaLaboral)
def eliminar_oferta(oferta_id: int, db: Session = Depends(get_db)):
    """Eliminar una oferta laboral"""
    db_oferta = crud.delete_oferta_laboral(db, oferta_id=oferta_id)
    if db_oferta is None:
        raise HTTPException(status_code=404, detail="Oferta laboral no encontrada")
    return db_oferta

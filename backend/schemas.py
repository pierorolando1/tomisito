from pydantic import BaseModel, EmailStr, Field, validator
from typing import Optional
from datetime import date, datetime
from decimal import Decimal

# ==================== SCHEMAS DE CATÁLOGO ====================

class TipoEmpresaBase(BaseModel):
    nombre: str = Field(..., max_length=100)

class TipoEmpresaCreate(TipoEmpresaBase):
    pass

class TipoEmpresa(TipoEmpresaBase):
    id_tipo_empresa: int
    
    class Config:
        from_attributes = True


class TipoServicioBase(BaseModel):
    nombre: str = Field(..., max_length=100)

class TipoServicioCreate(TipoServicioBase):
    pass

class TipoServicio(TipoServicioBase):
    id_tipo_servicio: int
    
    class Config:
        from_attributes = True


class TipoActividadBase(BaseModel):
    nombre: str = Field(..., max_length=100)

class TipoActividadCreate(TipoActividadBase):
    pass

class TipoActividad(TipoActividadBase):
    id_tipo_actividad: int
    
    class Config:
        from_attributes = True


class SectorLaboralBase(BaseModel):
    nombre: str = Field(..., max_length=100)

class SectorLaboralCreate(SectorLaboralBase):
    pass

class SectorLaboral(SectorLaboralBase):
    id_sector_laboral: int
    
    class Config:
        from_attributes = True


class MetodoPagoBase(BaseModel):
    nombre: str = Field(..., max_length=50)

class MetodoPagoCreate(MetodoPagoBase):
    pass

class MetodoPago(MetodoPagoBase):
    id_metodo_pago: int
    
    class Config:
        from_attributes = True


class EstadoPagoBase(BaseModel):
    nombre: str = Field(..., max_length=50)

class EstadoPagoCreate(EstadoPagoBase):
    pass

class EstadoPago(EstadoPagoBase):
    id_estado_pago: int
    
    class Config:
        from_attributes = True


class EstadoPostuacionBase(BaseModel):
    nombre: str = Field(..., max_length=50)

class EstadoPostuacionCreate(EstadoPostuacionBase):
    pass

class EstadoPostuacion(EstadoPostuacionBase):
    id_estado_postuacion: int
    
    class Config:
        from_attributes = True


# ==================== SCHEMAS PRINCIPALES ====================

class ClienteBase(BaseModel):
    dni_cliente: str = Field(..., min_length=8, max_length=8)
    nombre: str = Field(..., max_length=100)
    apellido_materno: str = Field(..., max_length=100)
    apellido_paterno: str = Field(..., max_length=100)
    correo: EmailStr
    telefono: Optional[str] = Field(None, max_length=20)
    cv_url: Optional[str] = Field(None, max_length=256)
    
    @validator('dni_cliente')
    def validate_dni(cls, v):
        if not v.isdigit():
            raise ValueError('DNI debe contener solo dígitos')
        if len(v) != 8:
            raise ValueError('DNI debe tener exactamente 8 dígitos')
        return v
    
    @validator('telefono')
    def validate_telefono(cls, v):
        if v and not v.replace('+', '').replace(' ', '').replace('-', '').isdigit():
            raise ValueError('Teléfono debe contener solo dígitos, espacios, guiones o +')
        return v

class ClienteCreate(ClienteBase):
    pass

class ClienteUpdate(BaseModel):
    nombre: Optional[str] = Field(None, max_length=100)
    apellido_materno: Optional[str] = Field(None, max_length=100)
    apellido_paterno: Optional[str] = Field(None, max_length=100)
    correo: Optional[EmailStr] = None
    telefono: Optional[str] = Field(None, max_length=20)
    cv_url: Optional[str] = Field(None, max_length=256)

class Cliente(ClienteBase):
    class Config:
        from_attributes = True


class EmpresaBase(BaseModel):
    ruc_empresa: str = Field(..., min_length=11, max_length=20)
    nombre: str = Field(..., max_length=250)
    contacto: Optional[str] = Field(None, max_length=150)
    direccion: Optional[str] = None
    telefono: Optional[str] = Field(None, max_length=20)
    id_tipo_empresa: Optional[int] = None
    id_sector_empresa: Optional[int] = None
    
    @validator('ruc_empresa')
    def validate_ruc(cls, v):
        # RUC peruano tiene 11 dígitos
        if not v.isdigit():
            raise ValueError('RUC debe contener solo dígitos')
        if len(v) != 11:
            raise ValueError('RUC debe tener exactamente 11 dígitos')
        return v

class EmpresaCreate(EmpresaBase):
    pass

class EmpresaUpdate(BaseModel):
    nombre: Optional[str] = Field(None, max_length=250)
    contacto: Optional[str] = Field(None, max_length=150)
    direccion: Optional[str] = None
    telefono: Optional[str] = Field(None, max_length=20)
    id_tipo_empresa: Optional[int] = None
    id_sector_empresa: Optional[int] = None

class Empresa(EmpresaBase):
    class Config:
        from_attributes = True


class ServicioBase(BaseModel):
    numero: Optional[str] = Field(None, max_length=100)
    duracion: Optional[str] = Field(None, max_length=100)
    id_tipo_servicio: Optional[int] = None
    ruc_empresa: Optional[str] = Field(None, min_length=11, max_length=20)

class ServicioCreate(ServicioBase):
    pass

class ServicioUpdate(BaseModel):
    numero: Optional[str] = Field(None, max_length=100)
    duracion: Optional[str] = Field(None, max_length=100)
    id_tipo_servicio: Optional[int] = None
    ruc_empresa: Optional[str] = Field(None, min_length=11, max_length=20)

class Servicio(ServicioBase):
    id_servicio: int
    
    class Config:
        from_attributes = True


class ContratoBase(BaseModel):
    dni_cliente: str = Field(..., min_length=8, max_length=8)
    fecha_inicio: date
    fecha_fin: Optional[date] = None
    id_servicio: Optional[int] = None
    
    @validator('fecha_fin')
    def validate_fecha_fin(cls, v, values):
        if v and 'fecha_inicio' in values and v < values['fecha_inicio']:
            raise ValueError('Fecha fin debe ser posterior a fecha inicio')
        return v

class ContratoCreate(ContratoBase):
    pass

class ContratoUpdate(BaseModel):
    fecha_inicio: Optional[date] = None
    fecha_fin: Optional[date] = None
    id_servicio: Optional[int] = None

class Contrato(ContratoBase):
    id_contrato: int
    
    class Config:
        from_attributes = True


class ActividadBase(BaseModel):
    inscripcion: Optional[str] = Field(None, max_length=256)
    fecha_datetime: Optional[datetime] = None
    id_tipo_actividad: Optional[int] = None
    dni_cliente: Optional[str] = Field(None, min_length=8, max_length=8)

class ActividadCreate(ActividadBase):
    pass

class ActividadUpdate(BaseModel):
    inscripcion: Optional[str] = Field(None, max_length=256)
    fecha_datetime: Optional[datetime] = None
    id_tipo_actividad: Optional[int] = None
    dni_cliente: Optional[str] = Field(None, min_length=8, max_length=8)

class Actividad(ActividadBase):
    id_actividad: int
    
    class Config:
        from_attributes = True


class OfertaLaboralBase(BaseModel):
    puesto: str = Field(..., max_length=150)
    descripcion: Optional[str] = None
    fecha_publicacion: date
    ruc_empresa: Optional[str] = Field(None, min_length=11, max_length=20)
    id_sector_laboral: Optional[int] = None

class OfertaLaboralCreate(OfertaLaboralBase):
    pass

class OfertaLaboralUpdate(BaseModel):
    puesto: Optional[str] = Field(None, max_length=150)
    descripcion: Optional[str] = None
    fecha_publicacion: Optional[date] = None
    ruc_empresa: Optional[str] = Field(None, min_length=11, max_length=20)
    id_sector_laboral: Optional[int] = None

class OfertaLaboral(OfertaLaboralBase):
    id_oferta: int
    
    class Config:
        from_attributes = True


class PostuacionBase(BaseModel):
    dni_cliente: str = Field(..., min_length=8, max_length=8)
    id_oferta: int
    fecha_postuacion: date
    id_estado_postuacion: Optional[int] = None

class PostuacionCreate(PostuacionBase):
    pass

class PostuacionUpdate(BaseModel):
    fecha_postuacion: Optional[date] = None
    id_estado_postuacion: Optional[int] = None

class Postuacion(PostuacionBase):
    id_postuacion: int
    
    class Config:
        from_attributes = True


class PagoBase(BaseModel):
    monto: Decimal = Field(..., ge=0, decimal_places=2)
    fecha_datetime: Optional[datetime] = None
    id_metodo_pago: Optional[int] = None
    id_estado_pago: Optional[int] = None
    dni_cliente: Optional[str] = Field(None, min_length=8, max_length=8)
    id_servicio: Optional[int] = None

class PagoCreate(PagoBase):
    pass

class PagoUpdate(BaseModel):
    monto: Optional[Decimal] = Field(None, ge=0, decimal_places=2)
    fecha_datetime: Optional[datetime] = None
    id_metodo_pago: Optional[int] = None
    id_estado_pago: Optional[int] = None
    dni_cliente: Optional[str] = Field(None, min_length=8, max_length=8)
    id_servicio: Optional[int] = None

class Pago(PagoBase):
    id_pago: int
    
    class Config:
        from_attributes = True


# ==================== INSCRIPCIONES ====================

class InscripcionProgramaBase(BaseModel):
    dni_cliente: str = Field(..., min_length=8, max_length=8)
    id_servicio: int
    fecha_inscripcion: date

class InscripcionProgramaCreate(InscripcionProgramaBase):
    pass

class InscripcionProgramaUpdate(BaseModel):
    fecha_inscripcion: Optional[date] = None

class InscripcionPrograma(InscripcionProgramaBase):
    id_inscripcion: int
    
    class Config:
        from_attributes = True

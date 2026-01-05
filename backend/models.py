from sqlalchemy import Column, Integer, String, Text, Date, DateTime, Numeric, ForeignKey
from sqlalchemy.orm import relationship
from database import Base
from datetime import datetime

# ==================== TABLAS DE CATÁLOGO ====================

class TipoEmpresa(Base):
    __tablename__ = "tipo_empresa"
    
    id_tipo_empresa = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(100), nullable=False)
    
    # Relaciones
    empresas = relationship("Empresa", back_populates="tipo_empresa")


class TipoServicio(Base):
    __tablename__ = "tipo_servicio"
    
    id_tipo_servicio = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(100), nullable=False)
    
    # Relaciones
    servicios = relationship("Servicio", back_populates="tipo_servicio")


class TipoActividad(Base):
    __tablename__ = "tipo_actividad"
    
    id_tipo_actividad = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(100), nullable=False)
    
    # Relaciones
    actividades = relationship("Actividad", back_populates="tipo_actividad")


class SectorLaboral(Base):
    __tablename__ = "sector_laboral"
    
    id_sector_laboral = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(100), nullable=False)
    
    # Relaciones
    ofertas_laborales = relationship("OfertaLaboral", back_populates="sector_laboral")


class MetodoPago(Base):
    __tablename__ = "metodo_pago"
    
    id_metodo_pago = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(50), nullable=False)
    
    # Relaciones
    pagos = relationship("Pago", back_populates="metodo_pago")


class EstadoPago(Base):
    __tablename__ = "estado_pago"
    
    id_estado_pago = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(50), nullable=False)
    
    # Relaciones
    pagos = relationship("Pago", back_populates="estado_pago")


class EstadoPostuacion(Base):
    __tablename__ = "estado_postuacion"
    
    id_estado_postuacion = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(50), nullable=False)
    
    # Relaciones
    postulaciones = relationship("Postuacion", back_populates="estado_postuacion")


# ==================== TABLAS PRINCIPALES ====================

class Cliente(Base):
    __tablename__ = "cliente"
    
    dni_cliente = Column(String(8), primary_key=True, index=True)
    nombre = Column(String(100), nullable=False)
    apellido_materno = Column(String(100), nullable=False)
    apellido_paterno = Column(String(100), nullable=False)
    correo = Column(String(100), nullable=False, unique=True)
    telefono = Column(String(20))
    cv_url = Column(String(256))
    
    # Relaciones
    contratos = relationship("Contrato", back_populates="cliente")
    postulaciones = relationship("Postuacion", back_populates="cliente")
    actividades = relationship("Actividad", back_populates="cliente")
    pago = relationship("Pago", back_populates="cliente", uselist=False)
    inscripciones = relationship("InscripcionPrograma", back_populates="cliente")


class Empresa(Base):
    __tablename__ = "empresa"
    
    ruc_empresa = Column(String(20), primary_key=True, index=True)
    nombre = Column(String(250), nullable=False)
    contacto = Column(String(150))
    direccion = Column(Text)
    telefono = Column(String(20))
    id_tipo_empresa = Column(Integer, ForeignKey("tipo_empresa.id_tipo_empresa"))
    id_sector_empresa = Column(Integer, ForeignKey("sector_laboral.id_sector_laboral"))
    
    # Relaciones
    tipo_empresa = relationship("TipoEmpresa", back_populates="empresas")
    sector_empresa = relationship("SectorLaboral")
    ofertas_laborales = relationship("OfertaLaboral", back_populates="empresa")
    servicio = relationship("Servicio", back_populates="empresa", uselist=False)


class Servicio(Base):
    __tablename__ = "servicio"
    
    id_servicio = Column(Integer, primary_key=True, index=True)
    numero = Column(String(100))
    duracion = Column(String(100))
    id_tipo_servicio = Column(Integer, ForeignKey("tipo_servicio.id_tipo_servicio"))
    ruc_empresa = Column(String(20), ForeignKey("empresa.ruc_empresa"), unique=True)
    
    # Relaciones
    tipo_servicio = relationship("TipoServicio", back_populates="servicios")
    contratos = relationship("Contrato", back_populates="servicio")
    empresa = relationship("Empresa", back_populates="servicio")
    pago = relationship("Pago", back_populates="servicio", uselist=False)
    inscripciones = relationship("InscripcionPrograma", back_populates="servicio")


class Contrato(Base):
    __tablename__ = "contrato"
    
    id_contrato = Column(Integer, primary_key=True, index=True)
    dni_cliente = Column(String(8), ForeignKey("cliente.dni_cliente"), nullable=False)
    fecha_inicio = Column(Date, nullable=False)
    fecha_fin = Column(Date)
    id_servicio = Column(Integer, ForeignKey("servicio.id_servicio"))
    
    # Relaciones
    cliente = relationship("Cliente", back_populates="contratos")
    servicio = relationship("Servicio", back_populates="contratos")


class Actividad(Base):
    __tablename__ = "actividad"
    
    id_actividad = Column(Integer, primary_key=True, index=True)
    inscripcion = Column(String(256))
    fecha_datetime = Column(DateTime)
    id_tipo_actividad = Column(Integer, ForeignKey("tipo_actividad.id_tipo_actividad"))
    dni_cliente = Column(String(8), ForeignKey("cliente.dni_cliente"))
    
    # Relaciones
    tipo_actividad = relationship("TipoActividad", back_populates="actividades")
    cliente = relationship("Cliente", back_populates="actividades")


class OfertaLaboral(Base):
    __tablename__ = "oferta_laboral"
    
    id_oferta = Column(Integer, primary_key=True, index=True)
    puesto = Column(String(150), nullable=False)
    descripcion = Column(Text)
    fecha_publicacion = Column(Date, nullable=False)
    ruc_empresa = Column(String(20), ForeignKey("empresa.ruc_empresa"))
    id_sector_laboral = Column(Integer, ForeignKey("sector_laboral.id_sector_laboral"))
    
    # Relaciones
    empresa = relationship("Empresa", back_populates="ofertas_laborales")
    sector_laboral = relationship("SectorLaboral", back_populates="ofertas_laborales")
    postulaciones = relationship("Postuacion", back_populates="oferta_laboral")


class Postuacion(Base):
    __tablename__ = "postuacion"
    
    id_postuacion = Column(Integer, primary_key=True, index=True)
    dni_cliente = Column(String(8), ForeignKey("cliente.dni_cliente"), nullable=False)
    id_oferta = Column(Integer, ForeignKey("oferta_laboral.id_oferta"), nullable=False)
    fecha_postuacion = Column(Date, nullable=False)
    id_estado_postuacion = Column(Integer, ForeignKey("estado_postuacion.id_estado_postuacion"))
    
    # Relaciones
    cliente = relationship("Cliente", back_populates="postulaciones")
    oferta_laboral = relationship("OfertaLaboral", back_populates="postulaciones")
    estado_postuacion = relationship("EstadoPostuacion", back_populates="postulaciones")


class Pago(Base):
    __tablename__ = "pago"
    
    id_pago = Column(Integer, primary_key=True, index=True)
    monto = Column(Numeric(10, 2), nullable=False)
    fecha_datetime = Column(DateTime, default=datetime.utcnow)
    id_metodo_pago = Column(Integer, ForeignKey("metodo_pago.id_metodo_pago"))
    id_estado_pago = Column(Integer, ForeignKey("estado_pago.id_estado_pago"))
    dni_cliente = Column(String(8), ForeignKey("cliente.dni_cliente"), unique=True)
    id_servicio = Column(Integer, ForeignKey("servicio.id_servicio"), unique=True)
    
    # Relaciones
    metodo_pago = relationship("MetodoPago", back_populates="pagos")
    estado_pago = relationship("EstadoPago", back_populates="pagos")
    cliente = relationship("Cliente", back_populates="pago")
    servicio = relationship("Servicio", back_populates="pago")


class InscripcionPrograma(Base):
    __tablename__ = "inscripcion_programa"
    
    id_inscripcion = Column(Integer, primary_key=True, index=True)
    dni_cliente = Column(String(8), ForeignKey("cliente.dni_cliente"), nullable=False)
    id_servicio = Column(Integer, ForeignKey("servicio.id_servicio"), nullable=False)
    fecha_inscripcion = Column(Date, nullable=False)
    
    # Relaciones
    cliente = relationship("Cliente", back_populates="inscripciones")
    servicio = relationship("Servicio", back_populates="inscripciones")

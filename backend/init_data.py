"""
Script para inicializar datos de catálogo en la base de datos de RECOLOCATE SAC
Ejecutar este script después de que la base de datos esté inicializada
"""

from sqlalchemy.orm import Session
from database import SessionLocal, init_db
import models

def init_catalog_data():
    """Inicializar datos de catálogo"""
    db = SessionLocal()
    
    try:
        print("Inicializando datos de catálogo...")
        
        # Tipos de Empresa
        tipos_empresa = [
            {"nombre": "Pública"},
            {"nombre": "Privada"},
            {"nombre": "Mixta"},
            {"nombre": "ONG"},
            {"nombre": "Startup"},
        ]
        
        for tipo_data in tipos_empresa:
            existing = db.query(models.TipoEmpresa).filter(
                models.TipoEmpresa.nombre == tipo_data["nombre"]
            ).first()
            if not existing:
                tipo = models.TipoEmpresa(**tipo_data)
                db.add(tipo)
        
        db.commit()
        print("✓ Tipos de empresa creados")
        
        # Sectores Laborales
        sectores = [
            {"nombre": "Tecnología e Informática"},
            {"nombre": "Salud y Medicina"},
            {"nombre": "Educación"},
            {"nombre": "Finanzas y Banca"},
            {"nombre": "Retail y Comercio"},
            {"nombre": "Manufactura e Industria"},
            {"nombre": "Construcción"},
            {"nombre": "Turismo y Hotelería"},
            {"nombre": "Telecomunicaciones"},
            {"nombre": "Energía y Minería"},
            {"nombre": "Agricultura y Agroindustria"},
            {"nombre": "Transporte y Logística"},
            {"nombre": "Marketing y Publicidad"},
            {"nombre": "Consultoría"},
            {"nombre": "Recursos Humanos"},
            {"nombre": "Legal"},
            {"nombre": "Administración Pública"},
            {"nombre": "Otros"},
        ]
        
        for sector_data in sectores:
            existing = db.query(models.SectorLaboral).filter(
                models.SectorLaboral.nombre == sector_data["nombre"]
            ).first()
            if not existing:
                sector = models.SectorLaboral(**sector_data)
                db.add(sector)
        
        db.commit()
        print("✓ Sectores laborales creados")
        
        # Tipos de Servicio
        tipos_servicio = [
            {"nombre": "Asesoría de Carrera"},
            {"nombre": "Capacitación Profesional"},
            {"nombre": "Networking Empresarial"},
            {"nombre": "Preparación para Entrevistas"},
            {"nombre": "Elaboración de CV"},
            {"nombre": "Coaching Ejecutivo"},
            {"nombre": "Evaluación de Competencias"},
            {"nombre": "Orientación Vocacional"},
        ]
        
        for tipo_data in tipos_servicio:
            existing = db.query(models.TipoServicio).filter(
                models.TipoServicio.nombre == tipo_data["nombre"]
            ).first()
            if not existing:
                tipo = models.TipoServicio(**tipo_data)
                db.add(tipo)
        
        db.commit()
        print("✓ Tipos de servicio creados")
        
        # Tipos de Actividad
        tipos_actividad = [
            {"nombre": "Taller"},
            {"nombre": "Conferencia"},
            {"nombre": "Entrevista Individual"},
            {"nombre": "Sesión Grupal"},
            {"nombre": "Webinar"},
            {"nombre": "Evaluación"},
            {"nombre": "Seguimiento"},
        ]
        
        for tipo_data in tipos_actividad:
            existing = db.query(models.TipoActividad).filter(
                models.TipoActividad.nombre == tipo_data["nombre"]
            ).first()
            if not existing:
                tipo = models.TipoActividad(**tipo_data)
                db.add(tipo)
        
        db.commit()
        print("✓ Tipos de actividad creados")
        
        # Métodos de Pago
        metodos_pago = [
            {"nombre": "Efectivo"},
            {"nombre": "Tarjeta de Crédito"},
            {"nombre": "Tarjeta de Débito"},
            {"nombre": "Transferencia Bancaria"},
            {"nombre": "Yape"},
            {"nombre": "Plin"},
            {"nombre": "Depósito Bancario"},
        ]
        
        for metodo_data in metodos_pago:
            existing = db.query(models.MetodoPago).filter(
                models.MetodoPago.nombre == metodo_data["nombre"]
            ).first()
            if not existing:
                metodo = models.MetodoPago(**metodo_data)
                db.add(metodo)
        
        db.commit()
        print("✓ Métodos de pago creados")
        
        # Estados de Pago
        estados_pago = [
            {"nombre": "Pendiente"},
            {"nombre": "Pagado"},
            {"nombre": "Cancelado"},
            {"nombre": "Reembolsado"},
        ]
        
        for estado_data in estados_pago:
            existing = db.query(models.EstadoPago).filter(
                models.EstadoPago.nombre == estado_data["nombre"]
            ).first()
            if not existing:
                estado = models.EstadoPago(**estado_data)
                db.add(estado)
        
        db.commit()
        print("✓ Estados de pago creados")
        
        # Estados de Postulación
        estados_postuacion = [
            {"nombre": "En Proceso"},
            {"nombre": "Aceptado"},
            {"nombre": "Rechazado"},
            {"nombre": "Retirado"},
            {"nombre": "En Entrevista"},
            {"nombre": "Finalista"},
        ]
        
        for estado_data in estados_postuacion:
            existing = db.query(models.EstadoPostuacion).filter(
                models.EstadoPostuacion.nombre == estado_data["nombre"]
            ).first()
            if not existing:
                estado = models.EstadoPostuacion(**estado_data)
                db.add(estado)
        
        db.commit()
        print("✓ Estados de postulación creados")
        
        print("\n✅ Todos los datos de catálogo han sido inicializados correctamente!")
        
    except Exception as e:
        print(f"❌ Error al inicializar datos: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    print("Esperando a que la base de datos esté lista...")
    init_db()
    print("Base de datos lista. Inicializando datos de catálogo...\n")
    init_catalog_data()

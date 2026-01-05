#!/usr/bin/env python3
"""
Script para poblar la base de datos con datos de prueba.
Genera al menos 200 registros distribuidos en todas las tablas.
"""

import requests
import random
from datetime import datetime, timedelta
from faker import Faker

# Configuración
API_URL = "http://localhost:8000"
fake = Faker('es_ES')  # Datos en español

# Listas de datos predefinidos
TIPOS_EMPRESA = ["SAC", "SA", "SRL", "EIRL", "SAA"]
SECTORES_LABORALES = ["Tecnología", "Finanzas", "Salud", "Educación", "Construcción", 
                       "Comercio", "Manufactura", "Servicios", "Minería", "Agricultura"]
TIPOS_SERVICIO = ["Outplacement Individual", "Outplacement Grupal", "Coaching Ejecutivo", 
                   "Asesoría de Carrera", "Capacitación Laboral"]
TIPOS_ACTIVIDAD = ["Taller", "Entrevista", "Capacitación", "Networking", "Evaluación", 
                    "Mentoría", "Simulación", "Webinar"]
METODOS_PAGO = ["Transferencia", "Tarjeta de Crédito", "Tarjeta de Débito", "Efectivo", "Cheque"]
ESTADOS_PAGO = ["Pendiente", "Pagado", "Cancelado", "Reembolsado"]
ESTADOS_POSTULACION = ["Pendiente", "Revisión", "Entrevista", "Seleccionado", "Rechazado"]

def post(endpoint, data):
    """Enviar POST request a la API"""
    try:
        response = requests.post(f"{API_URL}{endpoint}", json=data)
        if response.status_code in [200, 201]:
            return response.json()
        else:
            print(f"Error en {endpoint}: {response.status_code} - {response.text[:100]}")
            return None
    except Exception as e:
        print(f"Error en {endpoint}: {e}")
        return None

def create_catalogos():
    """Crear datos de catálogos"""
    print("\n📚 Creando catálogos...")
    
    # Tipos de Empresa
    for tipo in TIPOS_EMPRESA:
        post("/catalogos/tipos-empresa", {"nombre": tipo})
    print(f"  ✓ {len(TIPOS_EMPRESA)} tipos de empresa")
    
    # Sectores Laborales
    for sector in SECTORES_LABORALES:
        post("/catalogos/sectores-laborales", {"nombre": sector})
    print(f"  ✓ {len(SECTORES_LABORALES)} sectores laborales")
    
    # Tipos de Servicio
    for tipo in TIPOS_SERVICIO:
        post("/catalogos/tipos-servicio", {"nombre": tipo})
    print(f"  ✓ {len(TIPOS_SERVICIO)} tipos de servicio")
    
    # Tipos de Actividad
    for tipo in TIPOS_ACTIVIDAD:
        post("/catalogos/tipos-actividad", {"nombre": tipo})
    print(f"  ✓ {len(TIPOS_ACTIVIDAD)} tipos de actividad")
    
    # Métodos de Pago
    for metodo in METODOS_PAGO:
        post("/catalogos/metodos-pago", {"nombre": metodo})
    print(f"  ✓ {len(METODOS_PAGO)} métodos de pago")
    
    # Estados de Pago
    for estado in ESTADOS_PAGO:
        post("/catalogos/estados-pago", {"nombre": estado})
    print(f"  ✓ {len(ESTADOS_PAGO)} estados de pago")
    
    # Estados de Postulación
    for estado in ESTADOS_POSTULACION:
        post("/catalogos/estados-postuacion", {"nombre": estado})
    print(f"  ✓ {len(ESTADOS_POSTULACION)} estados de postulación")

def create_clientes(count=50):
    """Crear clientes"""
    print(f"\n👥 Creando {count} clientes...")
    clientes = []
    
    for i in range(count):
        dni = str(random.randint(10000000, 99999999))
        cliente = {
            "dni_cliente": dni,
            "nombre": fake.first_name(),
            "apellido_paterno": fake.last_name(),
            "apellido_materno": fake.last_name(),
            "correo": fake.unique.email(),
            "telefono": f"9{random.randint(10000000, 99999999)}",
            "cv_url": f"https://storage.example.com/cvs/{dni}.pdf"
        }
        result = post("/clientes/", cliente)
        if result:
            clientes.append(result)
    
    print(f"  ✓ {len(clientes)} clientes creados")
    return clientes

def create_empresas(count=30):
    """Crear empresas"""
    print(f"\n🏢 Creando {count} empresas...")
    empresas = []
    
    for i in range(count):
        ruc = f"20{random.randint(100000000, 999999999)}"
        empresa = {
            "ruc_empresa": ruc,
            "nombre": f"{fake.company()} {random.choice(TIPOS_EMPRESA)}",
            "contacto": fake.name(),
            "direccion": fake.address(),
            "telefono": f"01{random.randint(1000000, 9999999)}",
            "id_tipo_empresa": random.randint(1, len(TIPOS_EMPRESA)),
            "id_sector_empresa": random.randint(1, len(SECTORES_LABORALES))
        }
        result = post("/empresas/", empresa)
        if result:
            empresas.append(result)
    
    print(f"  ✓ {len(empresas)} empresas creadas")
    return empresas

def create_servicios(empresas, count=25):
    """Crear servicios (1:1 con empresa)"""
    print(f"\n📋 Creando {min(count, len(empresas))} servicios...")
    servicios = []
    
    # Tomar solo empresas que no tengan servicio (1:1)
    empresas_disponibles = empresas[:count]
    
    for i, empresa in enumerate(empresas_disponibles):
        duraciones = ["1 mes", "2 meses", "3 meses", "6 meses", "12 meses"]
        servicio = {
            "numero": f"SRV-{2024}{str(i+1).zfill(4)}",
            "duracion": random.choice(duraciones),
            "id_tipo_servicio": random.randint(1, len(TIPOS_SERVICIO)),
            "ruc_empresa": empresa["ruc_empresa"]
        }
        result = post("/servicios/", servicio)
        if result:
            servicios.append(result)
    
    print(f"  ✓ {len(servicios)} servicios creados")
    return servicios

def create_contratos(clientes, servicios, count=40):
    """Crear contratos (1:1 con cliente)"""
    print(f"\n📄 Creando {min(count, len(clientes))} contratos...")
    contratos = []
    
    clientes_disponibles = clientes[:count]
    
    for i, cliente in enumerate(clientes_disponibles):
        fecha_inicio = fake.date_between(start_date='-1y', end_date='today')
        contrato = {
            "dni_cliente": cliente["dni_cliente"],
            "fecha_inicio": fecha_inicio.isoformat(),
            "fecha_fin": (fecha_inicio + timedelta(days=random.randint(90, 365))).isoformat() if random.random() > 0.3 else None,
            "id_servicio": random.choice(servicios)["id_servicio"] if servicios else None
        }
        result = post("/contratos/", contrato)
        if result:
            contratos.append(result)
    
    print(f"  ✓ {len(contratos)} contratos creados")
    return contratos

def create_ofertas(empresas, count=40):
    """Crear ofertas laborales"""
    print(f"\n💼 Creando {count} ofertas laborales...")
    ofertas = []
    
    puestos = [
        "Desarrollador Full Stack", "Analista de Datos", "Gerente de Proyectos",
        "Contador Senior", "Ingeniero de Software", "Diseñador UX/UI",
        "Especialista en Marketing", "Administrador de Base de Datos",
        "Analista de Negocios", "Arquitecto de Soluciones", "Scrum Master",
        "Product Manager", "DevOps Engineer", "QA Automation", "Tech Lead"
    ]
    
    for i in range(count):
        oferta = {
            "puesto": random.choice(puestos),
            "descripcion": fake.paragraph(nb_sentences=5),
            "fecha_publicacion": fake.date_between(start_date='-3m', end_date='today').isoformat(),
            "id_sector_laboral": random.randint(1, len(SECTORES_LABORALES)),
            "ruc_empresa": random.choice(empresas)["ruc_empresa"]
        }
        result = post("/ofertas/", oferta)
        if result:
            ofertas.append(result)
    
    print(f"  ✓ {len(ofertas)} ofertas laborales creadas")
    return ofertas

def create_actividades(clientes, count=50):
    """Crear actividades"""
    print(f"\n📅 Creando {count} actividades...")
    actividades = []
    
    for i in range(count):
        fecha = fake.date_time_between(start_date='-6m', end_date='+1m')
        actividad = {
            "inscripcion": fake.sentence(nb_words=6),
            "fecha_datetime": fecha.strftime('%Y-%m-%dT%H:%M:%S'),
            "id_tipo_actividad": random.randint(1, len(TIPOS_ACTIVIDAD)),
            "dni_cliente": random.choice(clientes)["dni_cliente"]
        }
        result = post("/actividades/", actividad)
        if result:
            actividades.append(result)
    
    print(f"  ✓ {len(actividades)} actividades creadas")
    return actividades

def create_postulaciones(clientes, ofertas, count=60):
    """Crear postulaciones"""
    print(f"\n📨 Creando {count} postulaciones...")
    postulaciones = []
    
    if not ofertas:
        print("  ⚠ No hay ofertas disponibles para postulaciones")
        return postulaciones
    
    for i in range(count):
        postulacion = {
            "dni_cliente": random.choice(clientes)["dni_cliente"],
            "id_oferta": random.choice(ofertas)["id_oferta"],
            "fecha_postuacion": fake.date_between(start_date='-3m', end_date='today').isoformat(),
            "id_estado_postuacion": random.randint(1, len(ESTADOS_POSTULACION))
        }
        result = post("/postulaciones/", postulacion)
        if result:
            postulaciones.append(result)
    
    print(f"  ✓ {len(postulaciones)} postulaciones creadas")
    return postulaciones

def create_pagos(clientes, servicios, count=30):
    """Crear pagos (1:1 con cliente y servicio)"""
    print(f"\n💰 Creando {min(count, len(clientes), len(servicios))} pagos...")
    pagos = []
    
    if not servicios:
        print("  ⚠ No hay servicios disponibles para pagos")
        return pagos
    
    # Para mantener relación 1:1, usar clientes y servicios disponibles
    max_count = min(count, len(clientes), len(servicios))
    
    for i in range(max_count):
        fecha = fake.date_time_between(start_date='-6m', end_date='now')
        pago = {
            "monto": round(random.uniform(500, 15000), 2),
            "fecha_datetime": fecha.strftime('%Y-%m-%dT%H:%M:%S'),
            "id_metodo_pago": random.randint(1, len(METODOS_PAGO)),
            "id_estado_pago": random.randint(1, len(ESTADOS_PAGO)),
            "dni_cliente": clientes[i]["dni_cliente"],
            "id_servicio": servicios[i]["id_servicio"]
        }
        result = post("/pagos/", pago)
        if result:
            pagos.append(result)
    
    print(f"  ✓ {len(pagos)} pagos creados")
    return pagos

def create_inscripciones(clientes, servicios, count=40):
    """Crear inscripciones (1:N)"""
    print(f"\n🎓 Creando {count} inscripciones...")
    inscripciones = []
    
    if not servicios:
        print("  ⚠ No hay servicios disponibles para inscripciones")
        return inscripciones
    
    for i in range(count):
        inscripcion = {
            "dni_cliente": random.choice(clientes)["dni_cliente"],
            "id_servicio": random.choice(servicios)["id_servicio"],
            "fecha_inscripcion": fake.date_between(start_date='-6m', end_date='today').isoformat()
        }
        result = post("/inscripciones/", inscripcion)
        if result:
            inscripciones.append(result)
    
    print(f"  ✓ {len(inscripciones)} inscripciones creadas")
    return inscripciones


def main():
    print("=" * 60)
    print("🚀 SCRIPT DE POBLACIÓN DE BASE DE DATOS")
    print("=" * 60)
    print(f"API URL: {API_URL}")
    print(f"Fecha: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    # Verificar conexión
    try:
        response = requests.get(f"{API_URL}/")
        if response.status_code != 200:
            print("❌ Error: No se puede conectar a la API")
            return
        print("✅ Conexión a API exitosa\n")
    except:
        print("❌ Error: No se puede conectar a la API")
        return
    
    # Crear todos los datos
    create_catalogos()
    clientes = create_clientes(50)
    empresas = create_empresas(30)
    servicios = create_servicios(empresas, 25)
    contratos = create_contratos(clientes, servicios, 40)
    ofertas = create_ofertas(empresas, 40)
    actividades = create_actividades(clientes, 50)
    postulaciones = create_postulaciones(clientes, ofertas, 60)
    pagos = create_pagos(clientes, servicios, 25)
    inscripciones = create_inscripciones(clientes, servicios, 40)
    
    # Resumen
    total = (
        len(TIPOS_EMPRESA) + len(SECTORES_LABORALES) + len(TIPOS_SERVICIO) +
        len(TIPOS_ACTIVIDAD) + len(METODOS_PAGO) + len(ESTADOS_PAGO) +
        len(ESTADOS_POSTULACION) + len(clientes) + len(empresas) +
        len(servicios) + len(contratos) + len(ofertas) + len(actividades) +
        len(postulaciones) + len(pagos) + len(inscripciones)
    )
    
    print("\n" + "=" * 60)
    print("📊 RESUMEN DE DATOS CREADOS")
    print("=" * 60)
    print(f"  Catálogos:      {len(TIPOS_EMPRESA) + len(SECTORES_LABORALES) + len(TIPOS_SERVICIO) + len(TIPOS_ACTIVIDAD) + len(METODOS_PAGO) + len(ESTADOS_PAGO) + len(ESTADOS_POSTULACION)}")
    print(f"  Clientes:       {len(clientes)}")
    print(f"  Empresas:       {len(empresas)}")
    print(f"  Servicios:      {len(servicios)}")
    print(f"  Contratos:      {len(contratos)}")
    print(f"  Ofertas:        {len(ofertas)}")
    print(f"  Actividades:    {len(actividades)}")
    print(f"  Postulaciones:  {len(postulaciones)}")
    print(f"  Pagos:          {len(pagos)}")
    print(f"  Inscripciones:  {len(inscripciones)}")
    print(f"  ─────────────────────────────")
    print(f"  TOTAL:          {total} registros")
    print("=" * 60)
    print("✅ ¡Base de datos poblada exitosamente!")


if __name__ == "__main__":
    main()

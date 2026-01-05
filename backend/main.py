from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import init_db
from routers import clientes, empresas, servicios, contratos, actividades, ofertas, postulaciones, pagos, catalogos, inscripciones, reportes

app = FastAPI(
    title="RECOLOCATE SAC - Sistema de Outplacement",
    description="API REST para la gestión de servicios de outplacement de RECOLOCATE SAC",
    version="1.0.0",
    contact={
        "name": "RECOLOCATE SAC",
        "url": "https://recolocate.com.pe",
    },
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include all routers
app.include_router(clientes.router)
app.include_router(empresas.router)
app.include_router(servicios.router)
app.include_router(contratos.router)
app.include_router(actividades.router)
app.include_router(ofertas.router)
app.include_router(postulaciones.router)
app.include_router(pagos.router)
app.include_router(catalogos.router)
app.include_router(inscripciones.router)
app.include_router(reportes.router)

@app.on_event("startup")
def startup_event():
    init_db()

@app.get("/")
def read_root():
    return {
        "message": "Bienvenido a RECOLOCATE SAC - Sistema de Outplacement",
        "version": "1.0.0",
        "docs": "/docs",
        "redoc": "/redoc"
    }

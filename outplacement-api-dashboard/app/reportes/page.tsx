'use client'

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
    ArrowLeft,
    BarChart3,
    Users,
    Building2,
    FileText,
    CreditCard,
    GraduationCap,
    Send,
    TrendingUp,
    Calendar,
    DollarSign,
    Briefcase
} from "lucide-react"
import Link from "next/link"
import {
    reportesAPI,
    PagoDetalle,
    ContratoDetalle,
    InscripcionDetalle,
    PostulacionDetalle,
    ActividadDetalle,
    ResumenGeneral
} from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function ReportesPage() {
    const [resumen, setResumen] = useState<ResumenGeneral | null>(null)
    const [pagos, setPagos] = useState<PagoDetalle[]>([])
    const [contratos, setContratos] = useState<ContratoDetalle[]>([])
    const [inscripciones, setInscripciones] = useState<InscripcionDetalle[]>([])
    const [postulaciones, setPostulaciones] = useState<PostulacionDetalle[]>([])
    const [actividades, setActividades] = useState<ActividadDetalle[]>([])
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState("resumen")
    const { toast } = useToast()

    useEffect(() => {
        loadData()
    }, [])

    async function loadData() {
        try {
            setLoading(true)
            const [resumenData, pagosData, contratosData, inscripcionesData, postulacionesData, actividadesData] = await Promise.all([
                reportesAPI.resumen(),
                reportesAPI.pagosDetalle(),
                reportesAPI.contratosDetalle(),
                reportesAPI.inscripcionesDetalle(),
                reportesAPI.postulacionesDetalle(),
                reportesAPI.actividadesDetalle(),
            ])
            setResumen(resumenData)
            setPagos(pagosData)
            setContratos(contratosData)
            setInscripciones(inscripcionesData)
            setPostulaciones(postulacionesData)
            setActividades(actividadesData)
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudieron cargar los reportes",
                variant: "destructive",
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
            <div className="container mx-auto px-6 py-8">
                <div className="mb-8">
                    <Link href="/">
                        <Button variant="ghost" className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Volver al Dashboard
                        </Button>
                    </Link>

                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                            <BarChart3 className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold tracking-tight">Reportes</h1>
                            <p className="text-muted-foreground">
                                Visualización de datos con consultas complejas SQL (JOINs)
                            </p>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-12 text-muted-foreground">
                        Cargando reportes...
                    </div>
                ) : (
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                        <TabsList className="grid w-full grid-cols-6">
                            <TabsTrigger value="resumen" className="gap-2">
                                <TrendingUp className="w-4 h-4" />
                                Resumen
                            </TabsTrigger>
                            <TabsTrigger value="pagos" className="gap-2">
                                <CreditCard className="w-4 h-4" />
                                Pagos
                            </TabsTrigger>
                            <TabsTrigger value="contratos" className="gap-2">
                                <FileText className="w-4 h-4" />
                                Contratos
                            </TabsTrigger>
                            <TabsTrigger value="inscripciones" className="gap-2">
                                <GraduationCap className="w-4 h-4" />
                                Inscripciones
                            </TabsTrigger>
                            <TabsTrigger value="postulaciones" className="gap-2">
                                <Send className="w-4 h-4" />
                                Postulaciones
                            </TabsTrigger>
                            <TabsTrigger value="actividades" className="gap-2">
                                <Calendar className="w-4 h-4" />
                                Actividades
                            </TabsTrigger>
                        </TabsList>

                        {/* RESUMEN TAB */}
                        <TabsContent value="resumen" className="space-y-6">
                            {resumen && (
                                <>
                                    {/* Stats Cards */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                                        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20">
                                            <CardHeader className="pb-2">
                                                <CardTitle className="text-sm font-medium flex items-center gap-2">
                                                    <Users className="w-4 h-4 text-blue-600" />
                                                    Clientes
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="text-3xl font-bold text-blue-600">{resumen.total_clientes}</div>
                                            </CardContent>
                                        </Card>

                                        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20">
                                            <CardHeader className="pb-2">
                                                <CardTitle className="text-sm font-medium flex items-center gap-2">
                                                    <Building2 className="w-4 h-4 text-purple-600" />
                                                    Empresas
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="text-3xl font-bold text-purple-600">{resumen.total_empresas}</div>
                                            </CardContent>
                                        </Card>

                                        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20">
                                            <CardHeader className="pb-2">
                                                <CardTitle className="text-sm font-medium flex items-center gap-2">
                                                    <Briefcase className="w-4 h-4 text-green-600" />
                                                    Servicios
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="text-3xl font-bold text-green-600">{resumen.total_servicios}</div>
                                            </CardContent>
                                        </Card>

                                        <Card className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20">
                                            <CardHeader className="pb-2">
                                                <CardTitle className="text-sm font-medium flex items-center gap-2">
                                                    <FileText className="w-4 h-4 text-orange-600" />
                                                    Contratos
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="text-3xl font-bold text-orange-600">{resumen.total_contratos}</div>
                                            </CardContent>
                                        </Card>

                                        <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20">
                                            <CardHeader className="pb-2">
                                                <CardTitle className="text-sm font-medium flex items-center gap-2">
                                                    <DollarSign className="w-4 h-4 text-emerald-600" />
                                                    Monto Total
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="text-2xl font-bold text-emerald-600">
                                                    S/ {parseFloat(resumen.monto_total_pagos).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>

                                    {/* Relationship Stats */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <Card>
                                            <CardHeader>
                                                <CardTitle>Relaciones 1:1</CardTitle>
                                                <CardDescription>Estado de las relaciones uno a uno</CardDescription>
                                            </CardHeader>
                                            <CardContent className="space-y-4">
                                                <div className="flex justify-between items-center">
                                                    <span>Clientes con contrato:</span>
                                                    <Badge variant="default">{resumen.clientes_con_contrato} / {resumen.total_clientes}</Badge>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span>Clientes sin contrato:</span>
                                                    <Badge variant="outline">{resumen.clientes_sin_contrato}</Badge>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span>Clientes con pago:</span>
                                                    <Badge variant="default">{resumen.clientes_con_pago} / {resumen.total_clientes}</Badge>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span>Servicios con empresa:</span>
                                                    <Badge variant="default">{resumen.servicios_con_empresa} / {resumen.total_servicios}</Badge>
                                                </div>
                                            </CardContent>
                                        </Card>

                                        <Card>
                                            <CardHeader>
                                                <CardTitle>Postulaciones por Estado</CardTitle>
                                                <CardDescription>Distribución de estados de postulación</CardDescription>
                                            </CardHeader>
                                            <CardContent className="space-y-4">
                                                {Object.entries(resumen.postulaciones_por_estado).map(([estado, count]) => (
                                                    <div key={estado} className="flex justify-between items-center">
                                                        <span>{estado}:</span>
                                                        <Badge variant="secondary">{count}</Badge>
                                                    </div>
                                                ))}
                                            </CardContent>
                                        </Card>
                                    </div>

                                    {/* Additional Stats */}
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        <Card>
                                            <CardContent className="pt-6 text-center">
                                                <div className="text-4xl font-bold text-indigo-600">{resumen.total_ofertas}</div>
                                                <p className="text-sm text-muted-foreground mt-1">Ofertas Laborales</p>
                                            </CardContent>
                                        </Card>
                                        <Card>
                                            <CardContent className="pt-6 text-center">
                                                <div className="text-4xl font-bold text-pink-600">{resumen.total_actividades}</div>
                                                <p className="text-sm text-muted-foreground mt-1">Actividades</p>
                                            </CardContent>
                                        </Card>
                                        <Card>
                                            <CardContent className="pt-6 text-center">
                                                <div className="text-4xl font-bold text-cyan-600">{resumen.total_postulaciones}</div>
                                                <p className="text-sm text-muted-foreground mt-1">Postulaciones</p>
                                            </CardContent>
                                        </Card>
                                        <Card>
                                            <CardContent className="pt-6 text-center">
                                                <div className="text-4xl font-bold text-violet-600">{resumen.total_inscripciones}</div>
                                                <p className="text-sm text-muted-foreground mt-1">Inscripciones</p>
                                            </CardContent>
                                        </Card>
                                    </div>
                                </>
                            )}
                        </TabsContent>

                        {/* PAGOS TAB */}
                        <TabsContent value="pagos">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Pagos con Detalles Completos</CardTitle>
                                    <CardDescription>
                                        JOIN: Pago → Cliente → Servicio → Empresa → MétodoPago → EstadoPago
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="rounded-md border overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>ID</TableHead>
                                                    <TableHead>Cliente</TableHead>
                                                    <TableHead>Programa</TableHead>
                                                    <TableHead>Empresa</TableHead>
                                                    <TableHead>Monto</TableHead>
                                                    <TableHead>Método</TableHead>
                                                    <TableHead>Estado</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {pagos.map((pago) => (
                                                    <TableRow key={pago.id_pago}>
                                                        <TableCell>{pago.id_pago}</TableCell>
                                                        <TableCell>
                                                            <div>
                                                                <div className="font-medium">{pago.cliente_nombre} {pago.cliente_apellido}</div>
                                                                <div className="text-xs text-muted-foreground">{pago.dni_cliente}</div>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>{pago.servicio_numero || '-'}</TableCell>
                                                        <TableCell>{pago.empresa_nombre || '-'}</TableCell>
                                                        <TableCell className="font-medium">S/ {parseFloat(pago.monto).toFixed(2)}</TableCell>
                                                        <TableCell><Badge variant="outline">{pago.metodo_pago || '-'}</Badge></TableCell>
                                                        <TableCell><Badge variant="secondary">{pago.estado_pago || '-'}</Badge></TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* CONTRATOS TAB */}
                        <TabsContent value="contratos">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Contratos con Detalles Completos</CardTitle>
                                    <CardDescription>
                                        JOIN: Contrato → Cliente → Servicio → Empresa
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="rounded-md border overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>ID</TableHead>
                                                    <TableHead>Cliente</TableHead>
                                                    <TableHead>Programa</TableHead>
                                                    <TableHead>Empresa</TableHead>
                                                    <TableHead>Fecha Inicio</TableHead>
                                                    <TableHead>Fecha Fin</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {contratos.map((contrato) => (
                                                    <TableRow key={contrato.id_contrato}>
                                                        <TableCell>{contrato.id_contrato}</TableCell>
                                                        <TableCell>
                                                            <div>
                                                                <div className="font-medium">{contrato.cliente_nombre} {contrato.cliente_apellido}</div>
                                                                <div className="text-xs text-muted-foreground">{contrato.cliente_correo}</div>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>
                                                            <div>
                                                                <div>{contrato.servicio_numero || '-'}</div>
                                                                <div className="text-xs text-muted-foreground">{contrato.servicio_duracion}</div>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>{contrato.empresa_nombre || '-'}</TableCell>
                                                        <TableCell>{new Date(contrato.fecha_inicio).toLocaleDateString('es-PE')}</TableCell>
                                                        <TableCell>{contrato.fecha_fin ? new Date(contrato.fecha_fin).toLocaleDateString('es-PE') : '-'}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* INSCRIPCIONES TAB */}
                        <TabsContent value="inscripciones">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Inscripciones con Detalles Completos</CardTitle>
                                    <CardDescription>
                                        JOIN: Inscripción → Cliente → Servicio → TipoServicio → Empresa
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="rounded-md border overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>ID</TableHead>
                                                    <TableHead>Cliente</TableHead>
                                                    <TableHead>Programa</TableHead>
                                                    <TableHead>Tipo</TableHead>
                                                    <TableHead>Empresa</TableHead>
                                                    <TableHead>Fecha</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {inscripciones.map((inscripcion) => (
                                                    <TableRow key={inscripcion.id_inscripcion}>
                                                        <TableCell>{inscripcion.id_inscripcion}</TableCell>
                                                        <TableCell>
                                                            <div>
                                                                <div className="font-medium">{inscripcion.cliente_nombre} {inscripcion.cliente_apellido}</div>
                                                                <div className="text-xs text-muted-foreground">{inscripcion.dni_cliente}</div>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>
                                                            <div>
                                                                <div>{inscripcion.servicio_numero || '-'}</div>
                                                                <div className="text-xs text-muted-foreground">{inscripcion.servicio_duracion}</div>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell><Badge variant="outline">{inscripcion.tipo_servicio || '-'}</Badge></TableCell>
                                                        <TableCell>{inscripcion.empresa_nombre || '-'}</TableCell>
                                                        <TableCell>{new Date(inscripcion.fecha_inscripcion).toLocaleDateString('es-PE')}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* POSTULACIONES TAB */}
                        <TabsContent value="postulaciones">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Postulaciones con Detalles Completos</CardTitle>
                                    <CardDescription>
                                        JOIN: Postulación → Cliente → OfertaLaboral → Empresa → SectorLaboral → EstadoPostulación
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="rounded-md border overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>ID</TableHead>
                                                    <TableHead>Cliente</TableHead>
                                                    <TableHead>Puesto</TableHead>
                                                    <TableHead>Empresa</TableHead>
                                                    <TableHead>Sector</TableHead>
                                                    <TableHead>Estado</TableHead>
                                                    <TableHead>Fecha</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {postulaciones.map((postulacion) => (
                                                    <TableRow key={postulacion.id_postuacion}>
                                                        <TableCell>{postulacion.id_postuacion}</TableCell>
                                                        <TableCell>
                                                            <div>
                                                                <div className="font-medium">{postulacion.cliente_nombre} {postulacion.cliente_apellido}</div>
                                                                <div className="text-xs text-muted-foreground">{postulacion.cliente_correo}</div>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell className="font-medium">{postulacion.oferta_puesto || '-'}</TableCell>
                                                        <TableCell>{postulacion.empresa_nombre || '-'}</TableCell>
                                                        <TableCell><Badge variant="outline">{postulacion.sector_laboral || '-'}</Badge></TableCell>
                                                        <TableCell><Badge variant="secondary">{postulacion.estado_postulacion || '-'}</Badge></TableCell>
                                                        <TableCell>{new Date(postulacion.fecha_postuacion).toLocaleDateString('es-PE')}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* ACTIVIDADES TAB */}
                        <TabsContent value="actividades">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Actividades con Detalles Completos</CardTitle>
                                    <CardDescription>
                                        JOIN: Actividad → Cliente → TipoActividad
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="rounded-md border overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>ID</TableHead>
                                                    <TableHead>Cliente</TableHead>
                                                    <TableHead>Tipo</TableHead>
                                                    <TableHead>Inscripción</TableHead>
                                                    <TableHead>Fecha</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {actividades.map((actividad) => (
                                                    <TableRow key={actividad.id_actividad}>
                                                        <TableCell>{actividad.id_actividad}</TableCell>
                                                        <TableCell>
                                                            <div className="font-medium">{actividad.cliente_nombre} {actividad.cliente_apellido}</div>
                                                        </TableCell>
                                                        <TableCell><Badge variant="outline">{actividad.tipo_actividad || '-'}</Badge></TableCell>
                                                        <TableCell>{actividad.inscripcion || '-'}</TableCell>
                                                        <TableCell>
                                                            {actividad.fecha_datetime
                                                                ? new Date(actividad.fecha_datetime).toLocaleString('es-PE')
                                                                : '-'
                                                            }
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                )}
            </div>
        </div>
    )
}

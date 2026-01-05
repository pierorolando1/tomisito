'use client'

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Plus, ArrowLeft, Settings } from "lucide-react"
import Link from "next/link"
import { catalogosAPI, TipoEmpresa, TipoServicio, TipoActividad, SectorLaboral, MetodoPago, EstadoPago, EstadoPostulacion } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

type CatalogType = 'tiposEmpresa' | 'tiposServicio' | 'tiposActividad' | 'sectoresLaborales' | 'metodosPago' | 'estadosPago' | 'estadosPostulacion'

export default function CatalogosPage() {
    const [tiposEmpresa, setTiposEmpresa] = useState<TipoEmpresa[]>([])
    const [tiposServicio, setTiposServicio] = useState<TipoServicio[]>([])
    const [tiposActividad, setTiposActividad] = useState<TipoActividad[]>([])
    const [sectoresLaborales, setSectoresLaborales] = useState<SectorLaboral[]>([])
    const [metodosPago, setMetodosPago] = useState<MetodoPago[]>([])
    const [estadosPago, setEstadosPago] = useState<EstadoPago[]>([])
    const [estadosPostulacion, setEstadosPostulacion] = useState<EstadoPostulacion[]>([])
    const [loading, setLoading] = useState(true)
    const [dialogOpen, setDialogOpen] = useState(false)
    const [currentCatalog, setCurrentCatalog] = useState<CatalogType>('tiposEmpresa')
    const [newItemName, setNewItemName] = useState("")
    const { toast } = useToast()

    useEffect(() => {
        loadAllCatalogs()
    }, [])

    async function loadAllCatalogs() {
        try {
            setLoading(true)
            const [
                tiposEmpresaData,
                tiposServicioData,
                tiposActividadData,
                sectoresData,
                metodosData,
                estadosPagoData,
                estadosPostData,
            ] = await Promise.all([
                catalogosAPI.tiposEmpresa.list(),
                catalogosAPI.tiposServicio.list(),
                catalogosAPI.tiposActividad.list(),
                catalogosAPI.sectoresLaborales.list(),
                catalogosAPI.metodosPago.list(),
                catalogosAPI.estadosPago.list(),
                catalogosAPI.estadosPostulacion.list(),
            ])

            setTiposEmpresa(tiposEmpresaData)
            setTiposServicio(tiposServicioData)
            setTiposActividad(tiposActividadData)
            setSectoresLaborales(sectoresData)
            setMetodosPago(metodosData)
            setEstadosPago(estadosPagoData)
            setEstadosPostulacion(estadosPostData)
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudieron cargar los catálogos",
                variant: "destructive",
            })
        } finally {
            setLoading(false)
        }
    }

    function handleCreate(catalogType: CatalogType) {
        setCurrentCatalog(catalogType)
        setNewItemName("")
        setDialogOpen(true)
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        if (!newItemName.trim()) {
            toast({
                title: "Error",
                description: "El nombre no puede estar vacío",
                variant: "destructive",
            })
            return
        }

        try {
            switch (currentCatalog) {
                case 'tiposEmpresa':
                    await catalogosAPI.tiposEmpresa.create(newItemName)
                    break
                case 'tiposServicio':
                    await catalogosAPI.tiposServicio.create(newItemName)
                    break
                case 'tiposActividad':
                    await catalogosAPI.tiposActividad.create(newItemName)
                    break
                case 'sectoresLaborales':
                    await catalogosAPI.sectoresLaborales.create(newItemName)
                    break
                case 'metodosPago':
                    await catalogosAPI.metodosPago.create(newItemName)
                    break
                case 'estadosPago':
                    await catalogosAPI.estadosPago.create(newItemName)
                    break
                case 'estadosPostulacion':
                    await catalogosAPI.estadosPostulacion.create(newItemName)
                    break
            }

            toast({
                title: "Éxito",
                description: "Elemento creado correctamente",
            })

            setDialogOpen(false)
            loadAllCatalogs()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo crear el elemento",
                variant: "destructive",
            })
        }
    }

    const catalogTitles: Record<CatalogType, string> = {
        tiposEmpresa: "Tipos de Empresa",
        tiposServicio: "Tipos de Servicio",
        tiposActividad: "Tipos de Actividad",
        sectoresLaborales: "Sectores Laborales",
        metodosPago: "Métodos de Pago",
        estadosPago: "Estados de Pago",
        estadosPostulacion: "Estados de Postulación",
    }

    function CatalogTable({ items, catalogType }: { items: any[], catalogType: CatalogType }) {
        return (
            <Card className="border-border/50 bg-card/50 backdrop-blur">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>{catalogTitles[catalogType]}</CardTitle>
                            <CardDescription>
                                {items.length} elemento{items.length !== 1 ? 's' : ''} registrado{items.length !== 1 ? 's' : ''}
                            </CardDescription>
                        </div>
                        <Button onClick={() => handleCreate(catalogType)} size="sm" className="gap-2">
                            <Plus className="w-4 h-4" />
                            Agregar
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {items.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                            No hay elementos registrados
                        </div>
                    ) : (
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>ID</TableHead>
                                        <TableHead>Nombre</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {items.map((item) => (
                                        <TableRow key={Object.values(item)[0] as string}>
                                            <TableCell className="font-medium">{Object.values(item)[0]}</TableCell>
                                            <TableCell>{Object.values(item)[1]}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50 to-orange-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
            <div className="container mx-auto px-6 py-8">
                <div className="mb-8">
                    <Link href="/">
                        <Button variant="ghost" className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Volver al Dashboard
                        </Button>
                    </Link>

                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                            <Settings className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold tracking-tight">Catálogos del Sistema</h1>
                            <p className="text-muted-foreground">
                                Administra los catálogos y valores de referencia
                            </p>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-12 text-muted-foreground">
                        Cargando catálogos...
                    </div>
                ) : (
                    <Tabs defaultValue="empresas" className="space-y-6">
                        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-7">
                            <TabsTrigger value="empresas">Empresas</TabsTrigger>
                            <TabsTrigger value="servicios">Servicios</TabsTrigger>
                            <TabsTrigger value="actividades">Actividades</TabsTrigger>
                            <TabsTrigger value="sectores">Sectores</TabsTrigger>
                            <TabsTrigger value="pagos">Pagos</TabsTrigger>
                            <TabsTrigger value="estados-pago">Est. Pago</TabsTrigger>
                            <TabsTrigger value="estados-post">Est. Post.</TabsTrigger>
                        </TabsList>

                        <TabsContent value="empresas">
                            <CatalogTable items={tiposEmpresa} catalogType="tiposEmpresa" />
                        </TabsContent>

                        <TabsContent value="servicios">
                            <CatalogTable items={tiposServicio} catalogType="tiposServicio" />
                        </TabsContent>

                        <TabsContent value="actividades">
                            <CatalogTable items={tiposActividad} catalogType="tiposActividad" />
                        </TabsContent>

                        <TabsContent value="sectores">
                            <CatalogTable items={sectoresLaborales} catalogType="sectoresLaborales" />
                        </TabsContent>

                        <TabsContent value="pagos">
                            <CatalogTable items={metodosPago} catalogType="metodosPago" />
                        </TabsContent>

                        <TabsContent value="estados-pago">
                            <CatalogTable items={estadosPago} catalogType="estadosPago" />
                        </TabsContent>

                        <TabsContent value="estados-post">
                            <CatalogTable items={estadosPostulacion} catalogType="estadosPostulacion" />
                        </TabsContent>
                    </Tabs>
                )}

                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogContent>
                        <form onSubmit={handleSubmit}>
                            <DialogHeader>
                                <DialogTitle>Agregar {catalogTitles[currentCatalog]}</DialogTitle>
                                <DialogDescription>
                                    Ingresa el nombre del nuevo elemento
                                </DialogDescription>
                            </DialogHeader>

                            <div className="grid gap-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="nombre">Nombre *</Label>
                                    <Input
                                        id="nombre"
                                        value={newItemName}
                                        onChange={(e) => setNewItemName(e.target.value)}
                                        required
                                        placeholder="Nombre del elemento"
                                        autoFocus
                                    />
                                </div>
                            </div>

                            <DialogFooter>
                                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                                    Cancelar
                                </Button>
                                <Button type="submit">
                                    Crear
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    )
}

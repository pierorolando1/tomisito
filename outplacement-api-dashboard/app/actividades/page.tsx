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
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Pencil, Trash2, ArrowLeft, Calendar, User } from "lucide-react"
import Link from "next/link"
import {
    actividadesAPI,
    clientesAPI,
    catalogosAPI,
    Actividad,
    ActividadCreate,
    ActividadUpdate,
    Cliente,
    TipoActividad
} from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function ActividadesPage() {
    const [actividades, setActividades] = useState<Actividad[]>([])
    const [clientes, setClientes] = useState<Cliente[]>([])
    const [tiposActividad, setTiposActividad] = useState<TipoActividad[]>([])
    const [loading, setLoading] = useState(true)
    const [dialogOpen, setDialogOpen] = useState(false)
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
    const [editingActividad, setEditingActividad] = useState<Actividad | null>(null)
    const [deletingActividad, setDeletingActividad] = useState<Actividad | null>(null)
    const { toast } = useToast()

    const [formData, setFormData] = useState<ActividadCreate>({
        inscripcion: "",
        fecha_datetime: new Date().toISOString().slice(0, 16),
        id_tipo_actividad: undefined,
        dni_cliente: undefined,
    })

    useEffect(() => {
        loadData()
    }, [])

    async function loadData() {
        try {
            setLoading(true)
            const [actividadesData, clientesData, tiposData] = await Promise.all([
                actividadesAPI.list(),
                clientesAPI.list(),
                catalogosAPI.tiposActividad.list(),
            ])
            setActividades(actividadesData)
            setClientes(clientesData)
            setTiposActividad(tiposData)
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudieron cargar los datos",
                variant: "destructive",
            })
        } finally {
            setLoading(false)
        }
    }

    function handleCreate() {
        setEditingActividad(null)
        setFormData({
            inscripcion: "",
            fecha_datetime: new Date().toISOString().slice(0, 16),
            id_tipo_actividad: undefined,
            dni_cliente: undefined,
        })
        setDialogOpen(true)
    }

    function handleEdit(actividad: Actividad) {
        setEditingActividad(actividad)
        setFormData({
            inscripcion: actividad.inscripcion || "",
            fecha_datetime: actividad.fecha_datetime || new Date().toISOString().slice(0, 16),
            id_tipo_actividad: actividad.id_tipo_actividad,
            dni_cliente: actividad.dni_cliente,
        })
        setDialogOpen(true)
    }

    function handleDelete(actividad: Actividad) {
        setDeletingActividad(actividad)
        setDeleteDialogOpen(true)
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        try {
            if (editingActividad) {
                const updateData: ActividadUpdate = {
                    inscripcion: formData.inscripcion || undefined,
                    fecha_datetime: formData.fecha_datetime || undefined,
                    id_tipo_actividad: formData.id_tipo_actividad,
                    dni_cliente: formData.dni_cliente,
                }
                await actividadesAPI.update(editingActividad.id_actividad, updateData)
                toast({
                    title: "Éxito",
                    description: "Actividad actualizada correctamente",
                })
            } else {
                await actividadesAPI.create(formData)
                toast({
                    title: "Éxito",
                    description: "Actividad creada correctamente",
                })
            }

            setDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo guardar la actividad",
                variant: "destructive",
            })
        }
    }

    async function confirmDelete() {
        if (!deletingActividad) return

        try {
            await actividadesAPI.delete(deletingActividad.id_actividad)
            toast({
                title: "Éxito",
                description: "Actividad eliminada correctamente",
            })
            setDeleteDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo eliminar la actividad",
                variant: "destructive",
            })
        }
    }

    function getClienteNombre(dni?: string) {
        if (!dni) return "-"
        const cliente = clientes.find(c => c.dni_cliente === dni)
        return cliente ? `${cliente.nombre} ${cliente.apellido_paterno}` : dni
    }

    function getTipoNombre(id?: number) {
        if (!id) return "-"
        const tipo = tiposActividad.find(t => t.id_tipo_actividad === id)
        return tipo?.nombre || "Desconocido"
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-pink-50 to-rose-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
            <div className="container mx-auto px-6 py-8">
                <div className="mb-8">
                    <Link href="/">
                        <Button variant="ghost" className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Volver al Dashboard
                        </Button>
                    </Link>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-pink-600 to-rose-600 rounded-xl flex items-center justify-center shadow-lg">
                                <Calendar className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold tracking-tight">Actividades</h1>
                                <p className="text-muted-foreground">
                                    Gestiona actividades de clientes (1:N con Cliente)
                                </p>
                            </div>
                        </div>
                        <Button onClick={handleCreate} className="gap-2 shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Nueva Actividad
                        </Button>
                    </div>
                </div>

                <Card className="border-border/50 bg-card/50 backdrop-blur">
                    <CardHeader>
                        <CardTitle>Lista de Actividades</CardTitle>
                        <CardDescription>
                            {actividades.length} actividad{actividades.length !== 1 ? 'es' : ''} registrada{actividades.length !== 1 ? 's' : ''}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-12 text-muted-foreground">
                                Cargando actividades...
                            </div>
                        ) : actividades.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                No hay actividades registradas
                            </div>
                        ) : (
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>ID</TableHead>
                                            <TableHead>Cliente</TableHead>
                                            <TableHead>Tipo</TableHead>
                                            <TableHead>Inscripción</TableHead>
                                            <TableHead>Fecha</TableHead>
                                            <TableHead className="text-right">Acciones</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {actividades.map((actividad) => (
                                            <TableRow key={actividad.id_actividad}>
                                                <TableCell className="font-medium">{actividad.id_actividad}</TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <User className="w-4 h-4 text-muted-foreground" />
                                                        {getClienteNombre(actividad.dni_cliente)}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">{getTipoNombre(actividad.id_tipo_actividad)}</Badge>
                                                </TableCell>
                                                <TableCell>{actividad.inscripcion || "-"}</TableCell>
                                                <TableCell>
                                                    {actividad.fecha_datetime
                                                        ? new Date(actividad.fecha_datetime).toLocaleString('es-PE')
                                                        : "-"
                                                    }
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleEdit(actividad)}
                                                        >
                                                            <Pencil className="w-4 h-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleDelete(actividad)}
                                                        >
                                                            <Trash2 className="w-4 h-4 text-destructive" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogContent className="sm:max-w-[600px]">
                        <form onSubmit={handleSubmit}>
                            <DialogHeader>
                                <DialogTitle>
                                    {editingActividad ? "Editar Actividad" : "Nueva Actividad"}
                                </DialogTitle>
                                <DialogDescription>
                                    {editingActividad
                                        ? "Actualiza la información de la actividad"
                                        : "Un cliente puede realizar múltiples actividades (relación 1:N)."}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="grid gap-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="dni_cliente">Cliente (1:N)</Label>
                                    <Select
                                        value={formData.dni_cliente}
                                        onValueChange={(value) => setFormData({ ...formData, dni_cliente: value })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Seleccionar cliente" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {clientes.map((cliente) => (
                                                <SelectItem key={cliente.dni_cliente} value={cliente.dni_cliente}>
                                                    {cliente.nombre} {cliente.apellido_paterno} ({cliente.dni_cliente})
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <p className="text-xs text-muted-foreground">Un cliente puede tener múltiples actividades</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="id_tipo_actividad">Tipo de Actividad</Label>
                                        <Select
                                            value={formData.id_tipo_actividad?.toString()}
                                            onValueChange={(value) => setFormData({ ...formData, id_tipo_actividad: parseInt(value) })}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Seleccionar tipo" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {tiposActividad.map((tipo) => (
                                                    <SelectItem key={tipo.id_tipo_actividad} value={tipo.id_tipo_actividad.toString()}>
                                                        {tipo.nombre}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="fecha_datetime">Fecha y Hora</Label>
                                        <Input
                                            id="fecha_datetime"
                                            type="datetime-local"
                                            value={formData.fecha_datetime}
                                            onChange={(e) => setFormData({ ...formData, fecha_datetime: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="inscripcion">Inscripción/Descripción</Label>
                                    <Input
                                        id="inscripcion"
                                        value={formData.inscripcion}
                                        onChange={(e) => setFormData({ ...formData, inscripcion: e.target.value })}
                                        placeholder="Descripción de la actividad"
                                    />
                                </div>
                            </div>

                            <DialogFooter>
                                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                                    Cancelar
                                </Button>
                                <Button type="submit">
                                    {editingActividad ? "Actualizar" : "Crear"}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Confirmar Eliminación</DialogTitle>
                            <DialogDescription>
                                ¿Estás seguro de que deseas eliminar la actividad #{deletingActividad?.id_actividad}?
                                Esta acción no se puede deshacer.
                            </DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
                                Cancelar
                            </Button>
                            <Button variant="destructive" onClick={confirmDelete}>
                                Eliminar
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    )
}

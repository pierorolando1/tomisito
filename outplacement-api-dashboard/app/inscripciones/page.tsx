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
import { Plus, Pencil, Trash2, ArrowLeft, GraduationCap, User, Briefcase, Calendar } from "lucide-react"
import Link from "next/link"
import {
    inscripcionesAPI,
    clientesAPI,
    serviciosAPI,
    InscripcionPrograma,
    InscripcionProgramaCreate,
    InscripcionProgramaUpdate,
    Cliente,
    Servicio
} from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function InscripcionesPage() {
    const [inscripciones, setInscripciones] = useState<InscripcionPrograma[]>([])
    const [clientes, setClientes] = useState<Cliente[]>([])
    const [servicios, setServicios] = useState<Servicio[]>([])
    const [loading, setLoading] = useState(true)
    const [dialogOpen, setDialogOpen] = useState(false)
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
    const [editingInscripcion, setEditingInscripcion] = useState<InscripcionPrograma | null>(null)
    const [deletingInscripcion, setDeletingInscripcion] = useState<InscripcionPrograma | null>(null)
    const { toast } = useToast()

    const [formData, setFormData] = useState<InscripcionProgramaCreate>({
        dni_cliente: "",
        id_servicio: 0,
        fecha_inscripcion: new Date().toISOString().split('T')[0],
    })

    useEffect(() => {
        loadData()
    }, [])

    async function loadData() {
        try {
            setLoading(true)
            const [inscripcionesData, clientesData, serviciosData] = await Promise.all([
                inscripcionesAPI.list(),
                clientesAPI.list(),
                serviciosAPI.list(),
            ])
            setInscripciones(inscripcionesData)
            setClientes(clientesData)
            setServicios(serviciosData)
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
        setEditingInscripcion(null)
        setFormData({
            dni_cliente: "",
            id_servicio: 0,
            fecha_inscripcion: new Date().toISOString().split('T')[0],
        })
        setDialogOpen(true)
    }

    function handleEdit(inscripcion: InscripcionPrograma) {
        setEditingInscripcion(inscripcion)
        setFormData({
            dni_cliente: inscripcion.dni_cliente,
            id_servicio: inscripcion.id_servicio,
            fecha_inscripcion: inscripcion.fecha_inscripcion,
        })
        setDialogOpen(true)
    }

    function handleDelete(inscripcion: InscripcionPrograma) {
        setDeletingInscripcion(inscripcion)
        setDeleteDialogOpen(true)
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        try {
            if (editingInscripcion) {
                const updateData: InscripcionProgramaUpdate = {
                    fecha_inscripcion: formData.fecha_inscripcion,
                }
                await inscripcionesAPI.update(editingInscripcion.id_inscripcion, updateData)
                toast({
                    title: "Éxito",
                    description: "Inscripción actualizada correctamente",
                })
            } else {
                await inscripcionesAPI.create(formData)
                toast({
                    title: "Éxito",
                    description: "Inscripción creada correctamente",
                })
            }

            setDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo guardar la inscripción",
                variant: "destructive",
            })
        }
    }

    async function confirmDelete() {
        if (!deletingInscripcion) return

        try {
            await inscripcionesAPI.delete(deletingInscripcion.id_inscripcion)
            toast({
                title: "Éxito",
                description: "Inscripción eliminada correctamente",
            })
            setDeleteDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo eliminar la inscripción",
                variant: "destructive",
            })
        }
    }

    function getClienteNombre(dni: string) {
        const cliente = clientes.find(c => c.dni_cliente === dni)
        return cliente ? `${cliente.nombre} ${cliente.apellido_paterno}` : dni
    }

    function getServicioNombre(id: number) {
        const servicio = servicios.find(s => s.id_servicio === id)
        return servicio?.numero || `Programa #${id}`
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50 to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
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
                            <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                                <GraduationCap className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold tracking-tight">Inscripciones</h1>
                                <p className="text-muted-foreground">
                                    Gestiona inscripciones de clientes a programas (1:N)
                                </p>
                            </div>
                        </div>
                        <Button onClick={handleCreate} className="gap-2 shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Nueva Inscripción
                        </Button>
                    </div>
                </div>

                <Card className="border-border/50 bg-card/50 backdrop-blur">
                    <CardHeader>
                        <CardTitle>Lista de Inscripciones</CardTitle>
                        <CardDescription>
                            {inscripciones.length} inscripción{inscripciones.length !== 1 ? 'es' : ''} registrada{inscripciones.length !== 1 ? 's' : ''}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-12 text-muted-foreground">
                                Cargando inscripciones...
                            </div>
                        ) : inscripciones.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                No hay inscripciones registradas
                            </div>
                        ) : (
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>ID</TableHead>
                                            <TableHead>Cliente</TableHead>
                                            <TableHead>Programa</TableHead>
                                            <TableHead>Fecha Inscripción</TableHead>
                                            <TableHead className="text-right">Acciones</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {inscripciones.map((inscripcion) => (
                                            <TableRow key={inscripcion.id_inscripcion}>
                                                <TableCell className="font-medium">{inscripcion.id_inscripcion}</TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <User className="w-4 h-4 text-muted-foreground" />
                                                        {getClienteNombre(inscripcion.dni_cliente)}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <Briefcase className="w-4 h-4 text-muted-foreground" />
                                                        {getServicioNombre(inscripcion.id_servicio)}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <Calendar className="w-4 h-4 text-muted-foreground" />
                                                        {new Date(inscripcion.fecha_inscripcion).toLocaleDateString('es-PE')}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleEdit(inscripcion)}
                                                        >
                                                            <Pencil className="w-4 h-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleDelete(inscripcion)}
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
                                    {editingInscripcion ? "Editar Inscripción" : "Nueva Inscripción"}
                                </DialogTitle>
                                <DialogDescription>
                                    {editingInscripcion
                                        ? "Actualiza la información de la inscripción"
                                        : "Un cliente puede inscribirse en múltiples programas (relación 1:N)."}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="grid gap-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="dni_cliente">Cliente * (1:N)</Label>
                                    <Select
                                        value={formData.dni_cliente}
                                        onValueChange={(value) => setFormData({ ...formData, dni_cliente: value })}
                                        disabled={!!editingInscripcion}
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
                                    <p className="text-xs text-muted-foreground">Un cliente puede inscribirse en múltiples programas</p>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="id_servicio">Programa/Servicio *</Label>
                                    <Select
                                        value={formData.id_servicio?.toString()}
                                        onValueChange={(value) => setFormData({ ...formData, id_servicio: parseInt(value) })}
                                        disabled={!!editingInscripcion}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Seleccionar programa" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {servicios.map((servicio) => (
                                                <SelectItem key={servicio.id_servicio} value={servicio.id_servicio.toString()}>
                                                    {servicio.numero || `Programa #${servicio.id_servicio}`}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="fecha_inscripcion">Fecha de Inscripción *</Label>
                                    <Input
                                        id="fecha_inscripcion"
                                        type="date"
                                        value={formData.fecha_inscripcion}
                                        onChange={(e) => setFormData({ ...formData, fecha_inscripcion: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <DialogFooter>
                                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                                    Cancelar
                                </Button>
                                <Button type="submit">
                                    {editingInscripcion ? "Actualizar" : "Crear"}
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
                                ¿Estás seguro de que deseas eliminar la inscripción #{deletingInscripcion?.id_inscripcion}?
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

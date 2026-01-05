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
import { Plus, Pencil, Trash2, ArrowLeft, Send, User, BriefcaseIcon, Calendar } from "lucide-react"
import Link from "next/link"
import {
    postulacionesAPI,
    clientesAPI,
    ofertasAPI,
    catalogosAPI,
    Postulacion,
    PostulacionCreate,
    PostulacionUpdate,
    Cliente,
    OfertaLaboral,
    EstadoPostulacion
} from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function PostulacionesPage() {
    const [postulaciones, setPostulaciones] = useState<Postulacion[]>([])
    const [clientes, setClientes] = useState<Cliente[]>([])
    const [ofertas, setOfertas] = useState<OfertaLaboral[]>([])
    const [estadosPostulacion, setEstadosPostulacion] = useState<EstadoPostulacion[]>([])
    const [loading, setLoading] = useState(true)
    const [dialogOpen, setDialogOpen] = useState(false)
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
    const [editingPostulacion, setEditingPostulacion] = useState<Postulacion | null>(null)
    const [deletingPostulacion, setDeletingPostulacion] = useState<Postulacion | null>(null)
    const { toast } = useToast()

    const [formData, setFormData] = useState<PostulacionCreate>({
        dni_cliente: "",
        id_oferta: 0,
        fecha_postuacion: new Date().toISOString().split('T')[0],
        id_estado_postuacion: undefined,
    })

    useEffect(() => {
        loadData()
    }, [])

    async function loadData() {
        try {
            setLoading(true)
            const [postulacionesData, clientesData, ofertasData, estadosData] = await Promise.all([
                postulacionesAPI.list(),
                clientesAPI.list(),
                ofertasAPI.list(),
                catalogosAPI.estadosPostulacion.list(),
            ])
            setPostulaciones(postulacionesData)
            setClientes(clientesData)
            setOfertas(ofertasData)
            setEstadosPostulacion(estadosData)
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
        setEditingPostulacion(null)
        setFormData({
            dni_cliente: "",
            id_oferta: 0,
            fecha_postuacion: new Date().toISOString().split('T')[0],
            id_estado_postuacion: undefined,
        })
        setDialogOpen(true)
    }

    function handleEdit(postulacion: Postulacion) {
        setEditingPostulacion(postulacion)
        setFormData({
            dni_cliente: postulacion.dni_cliente,
            id_oferta: postulacion.id_oferta,
            fecha_postuacion: postulacion.fecha_postuacion,
            id_estado_postuacion: postulacion.id_estado_postuacion,
        })
        setDialogOpen(true)
    }

    function handleDelete(postulacion: Postulacion) {
        setDeletingPostulacion(postulacion)
        setDeleteDialogOpen(true)
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        try {
            if (editingPostulacion) {
                const updateData: PostulacionUpdate = {
                    fecha_postuacion: formData.fecha_postuacion,
                    id_estado_postuacion: formData.id_estado_postuacion,
                }
                await postulacionesAPI.update(editingPostulacion.id_postuacion, updateData)
                toast({
                    title: "Éxito",
                    description: "Postulación actualizada correctamente",
                })
            } else {
                await postulacionesAPI.create(formData)
                toast({
                    title: "Éxito",
                    description: "Postulación creada correctamente",
                })
            }

            setDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo guardar la postulación",
                variant: "destructive",
            })
        }
    }

    async function confirmDelete() {
        if (!deletingPostulacion) return

        try {
            await postulacionesAPI.delete(deletingPostulacion.id_postuacion)
            toast({
                title: "Éxito",
                description: "Postulación eliminada correctamente",
            })
            setDeleteDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo eliminar la postulación",
                variant: "destructive",
            })
        }
    }

    function getClienteNombre(dni: string) {
        const cliente = clientes.find(c => c.dni_cliente === dni)
        return cliente ? `${cliente.nombre} ${cliente.apellido_paterno}` : dni
    }

    function getOfertaNombre(id: number) {
        const oferta = ofertas.find(o => o.id_oferta === id)
        return oferta?.puesto || `Oferta #${id}`
    }

    function getEstadoNombre(id?: number) {
        if (!id) return "-"
        const estado = estadosPostulacion.find(e => e.id_estado_postuacion === id)
        return estado?.nombre || "Desconocido"
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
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
                            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                                <Send className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold tracking-tight">Postulaciones</h1>
                                <p className="text-muted-foreground">
                                    Seguimiento de postulaciones de clientes a ofertas laborales
                                </p>
                            </div>
                        </div>
                        <Button onClick={handleCreate} className="gap-2 shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Nueva Postulación
                        </Button>
                    </div>
                </div>

                <Card className="border-border/50 bg-card/50 backdrop-blur">
                    <CardHeader>
                        <CardTitle>Lista de Postulaciones</CardTitle>
                        <CardDescription>
                            {postulaciones.length} postulación{postulaciones.length !== 1 ? 'es' : ''} registrada{postulaciones.length !== 1 ? 's' : ''}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-12 text-muted-foreground">
                                Cargando postulaciones...
                            </div>
                        ) : postulaciones.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                No hay postulaciones registradas
                            </div>
                        ) : (
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>ID</TableHead>
                                            <TableHead>Cliente</TableHead>
                                            <TableHead>Oferta</TableHead>
                                            <TableHead>Fecha</TableHead>
                                            <TableHead>Estado</TableHead>
                                            <TableHead className="text-right">Acciones</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {postulaciones.map((postulacion) => (
                                            <TableRow key={postulacion.id_postuacion}>
                                                <TableCell className="font-medium">{postulacion.id_postuacion}</TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <User className="w-4 h-4 text-muted-foreground" />
                                                        {getClienteNombre(postulacion.dni_cliente)}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <BriefcaseIcon className="w-4 h-4 text-muted-foreground" />
                                                        {getOfertaNombre(postulacion.id_oferta)}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <Calendar className="w-4 h-4 text-muted-foreground" />
                                                        {new Date(postulacion.fecha_postuacion).toLocaleDateString('es-PE')}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="secondary">{getEstadoNombre(postulacion.id_estado_postuacion)}</Badge>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleEdit(postulacion)}
                                                        >
                                                            <Pencil className="w-4 h-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleDelete(postulacion)}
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
                                    {editingPostulacion ? "Editar Postulación" : "Nueva Postulación"}
                                </DialogTitle>
                                <DialogDescription>
                                    {editingPostulacion
                                        ? "Actualiza la información de la postulación"
                                        : "Registra una nueva postulación de un cliente a una oferta laboral."}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="dni_cliente">Cliente *</Label>
                                        <Select
                                            value={formData.dni_cliente}
                                            onValueChange={(value) => setFormData({ ...formData, dni_cliente: value })}
                                            disabled={!!editingPostulacion}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Seleccionar cliente" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {clientes.map((cliente) => (
                                                    <SelectItem key={cliente.dni_cliente} value={cliente.dni_cliente}>
                                                        {cliente.nombre} {cliente.apellido_paterno}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="id_oferta">Oferta Laboral *</Label>
                                        <Select
                                            value={formData.id_oferta?.toString()}
                                            onValueChange={(value) => setFormData({ ...formData, id_oferta: parseInt(value) })}
                                            disabled={!!editingPostulacion}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Seleccionar oferta" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {ofertas.map((oferta) => (
                                                    <SelectItem key={oferta.id_oferta} value={oferta.id_oferta.toString()}>
                                                        {oferta.puesto}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="fecha_postuacion">Fecha de Postulación *</Label>
                                        <Input
                                            id="fecha_postuacion"
                                            type="date"
                                            value={formData.fecha_postuacion}
                                            onChange={(e) => setFormData({ ...formData, fecha_postuacion: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="id_estado_postuacion">Estado</Label>
                                        <Select
                                            value={formData.id_estado_postuacion?.toString()}
                                            onValueChange={(value) => setFormData({ ...formData, id_estado_postuacion: parseInt(value) })}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Seleccionar estado" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {estadosPostulacion.map((estado) => (
                                                    <SelectItem key={estado.id_estado_postuacion} value={estado.id_estado_postuacion.toString()}>
                                                        {estado.nombre}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </div>

                            <DialogFooter>
                                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                                    Cancelar
                                </Button>
                                <Button type="submit">
                                    {editingPostulacion ? "Actualizar" : "Crear"}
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
                                ¿Estás seguro de que deseas eliminar la postulación #{deletingPostulacion?.id_postuacion}?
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

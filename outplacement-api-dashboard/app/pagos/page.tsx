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
import { Plus, Pencil, Trash2, ArrowLeft, CreditCard, User, Briefcase } from "lucide-react"
import Link from "next/link"
import {
    pagosAPI,
    clientesAPI,
    serviciosAPI,
    catalogosAPI,
    Pago,
    PagoCreate,
    PagoUpdate,
    Cliente,
    Servicio,
    MetodoPago,
    EstadoPago
} from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function PagosPage() {
    const [pagos, setPagos] = useState<Pago[]>([])
    const [clientes, setClientes] = useState<Cliente[]>([])
    const [servicios, setServicios] = useState<Servicio[]>([])
    const [metodosPago, setMetodosPago] = useState<MetodoPago[]>([])
    const [estadosPago, setEstadosPago] = useState<EstadoPago[]>([])
    const [loading, setLoading] = useState(true)
    const [dialogOpen, setDialogOpen] = useState(false)
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
    const [editingPago, setEditingPago] = useState<Pago | null>(null)
    const [deletingPago, setDeletingPago] = useState<Pago | null>(null)
    const { toast } = useToast()

    const [formData, setFormData] = useState<PagoCreate>({
        monto: "",
        fecha_datetime: new Date().toISOString().slice(0, 16),
        id_metodo_pago: undefined,
        id_estado_pago: undefined,
        dni_cliente: undefined,
        id_servicio: undefined,
    })

    useEffect(() => {
        loadData()
    }, [])

    async function loadData() {
        try {
            setLoading(true)
            const [pagosData, clientesData, serviciosData, metodosData, estadosData] = await Promise.all([
                pagosAPI.list(),
                clientesAPI.list(),
                serviciosAPI.list(),
                catalogosAPI.metodosPago.list(),
                catalogosAPI.estadosPago.list(),
            ])
            setPagos(pagosData)
            setClientes(clientesData)
            setServicios(serviciosData)
            setMetodosPago(metodosData)
            setEstadosPago(estadosData)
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

    // Filtrar clientes y servicios que ya tienen pago asignado (relación 1:1)
    function getAvailableClientes() {
        const clientesConPago = pagos
            .filter(p => p.dni_cliente)
            .map(p => p.dni_cliente)
        return clientes.filter(c =>
            !clientesConPago.includes(c.dni_cliente) ||
            (editingPago && editingPago.dni_cliente === c.dni_cliente)
        )
    }

    function getAvailableServicios() {
        const serviciosConPago = pagos
            .filter(p => p.id_servicio)
            .map(p => p.id_servicio)
        return servicios.filter(s =>
            !serviciosConPago.includes(s.id_servicio) ||
            (editingPago && editingPago.id_servicio === s.id_servicio)
        )
    }

    function handleCreate() {
        setEditingPago(null)
        setFormData({
            monto: "",
            fecha_datetime: new Date().toISOString().slice(0, 16),
            id_metodo_pago: undefined,
            id_estado_pago: undefined,
            dni_cliente: undefined,
            id_servicio: undefined,
        })
        setDialogOpen(true)
    }

    function handleEdit(pago: Pago) {
        setEditingPago(pago)
        setFormData({
            monto: pago.monto,
            fecha_datetime: pago.fecha_datetime || new Date().toISOString().slice(0, 16),
            id_metodo_pago: pago.id_metodo_pago,
            id_estado_pago: pago.id_estado_pago,
            dni_cliente: pago.dni_cliente,
            id_servicio: pago.id_servicio,
        })
        setDialogOpen(true)
    }

    function handleDelete(pago: Pago) {
        setDeletingPago(pago)
        setDeleteDialogOpen(true)
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        try {
            if (editingPago) {
                const updateData: PagoUpdate = {
                    monto: formData.monto,
                    fecha_datetime: formData.fecha_datetime || undefined,
                    id_metodo_pago: formData.id_metodo_pago,
                    id_estado_pago: formData.id_estado_pago,
                    dni_cliente: formData.dni_cliente,
                    id_servicio: formData.id_servicio,
                }
                await pagosAPI.update(editingPago.id_pago, updateData)
                toast({
                    title: "Éxito",
                    description: "Pago actualizado correctamente",
                })
            } else {
                await pagosAPI.create(formData)
                toast({
                    title: "Éxito",
                    description: "Pago creado correctamente",
                })
            }

            setDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo guardar el pago",
                variant: "destructive",
            })
        }
    }

    async function confirmDelete() {
        if (!deletingPago) return

        try {
            await pagosAPI.delete(deletingPago.id_pago)
            toast({
                title: "Éxito",
                description: "Pago eliminado correctamente",
            })
            setDeleteDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo eliminar el pago",
                variant: "destructive",
            })
        }
    }

    function getClienteNombre(dni?: string) {
        if (!dni) return "-"
        const cliente = clientes.find(c => c.dni_cliente === dni)
        return cliente ? `${cliente.nombre} ${cliente.apellido_paterno}` : dni
    }

    function getServicioNombre(id?: number) {
        if (!id) return "-"
        const servicio = servicios.find(s => s.id_servicio === id)
        return servicio?.numero || `Servicio #${id}`
    }

    function getMetodoNombre(id?: number) {
        if (!id) return "-"
        const metodo = metodosPago.find(m => m.id_metodo_pago === id)
        return metodo?.nombre || "Desconocido"
    }

    function getEstadoNombre(id?: number) {
        if (!id) return "-"
        const estado = estadosPago.find(e => e.id_estado_pago === id)
        return estado?.nombre || "Desconocido"
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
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
                            <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                                <CreditCard className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold tracking-tight">Pagos</h1>
                                <p className="text-muted-foreground">
                                    Gestiona pagos de clientes (1:1 con Cliente y Programa)
                                </p>
                            </div>
                        </div>
                        <Button onClick={handleCreate} className="gap-2 shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Nuevo Pago
                        </Button>
                    </div>
                </div>

                <Card className="border-border/50 bg-card/50 backdrop-blur">
                    <CardHeader>
                        <CardTitle>Lista de Pagos</CardTitle>
                        <CardDescription>
                            {pagos.length} pago{pagos.length !== 1 ? 's' : ''} registrado{pagos.length !== 1 ? 's' : ''}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-12 text-muted-foreground">
                                Cargando pagos...
                            </div>
                        ) : pagos.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                No hay pagos registrados
                            </div>
                        ) : (
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>ID</TableHead>
                                            <TableHead>Cliente</TableHead>
                                            <TableHead>Programa</TableHead>
                                            <TableHead>Monto</TableHead>
                                            <TableHead>Método</TableHead>
                                            <TableHead>Estado</TableHead>
                                            <TableHead className="text-right">Acciones</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {pagos.map((pago) => (
                                            <TableRow key={pago.id_pago}>
                                                <TableCell className="font-medium">{pago.id_pago}</TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <User className="w-4 h-4 text-muted-foreground" />
                                                        {getClienteNombre(pago.dni_cliente)}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <Briefcase className="w-4 h-4 text-muted-foreground" />
                                                        {getServicioNombre(pago.id_servicio)}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="font-medium">
                                                    S/ {parseFloat(pago.monto).toFixed(2)}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">{getMetodoNombre(pago.id_metodo_pago)}</Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="secondary">{getEstadoNombre(pago.id_estado_pago)}</Badge>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleEdit(pago)}
                                                        >
                                                            <Pencil className="w-4 h-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleDelete(pago)}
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
                                    {editingPago ? "Editar Pago" : "Nuevo Pago"}
                                </DialogTitle>
                                <DialogDescription>
                                    {editingPago
                                        ? "Actualiza la información del pago"
                                        : "Completa los datos del nuevo pago. Cada pago está asociado a un único cliente y programa."}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="dni_cliente">Cliente * (1:1)</Label>
                                        <Select
                                            value={formData.dni_cliente}
                                            onValueChange={(value) => setFormData({ ...formData, dni_cliente: value })}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Seleccionar cliente" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {getAvailableClientes().map((cliente) => (
                                                    <SelectItem key={cliente.dni_cliente} value={cliente.dni_cliente}>
                                                        {cliente.nombre} {cliente.apellido_paterno} ({cliente.dni_cliente})
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <p className="text-xs text-muted-foreground">Solo clientes sin pago asignado</p>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="id_servicio">Programa/Servicio * (1:1)</Label>
                                        <Select
                                            value={formData.id_servicio?.toString()}
                                            onValueChange={(value) => setFormData({ ...formData, id_servicio: parseInt(value) })}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Seleccionar programa" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {getAvailableServicios().map((servicio) => (
                                                    <SelectItem key={servicio.id_servicio} value={servicio.id_servicio.toString()}>
                                                        {servicio.numero || `Servicio #${servicio.id_servicio}`}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <p className="text-xs text-muted-foreground">Solo programas sin pago asignado</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="monto">Monto (S/) *</Label>
                                        <Input
                                            id="monto"
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={formData.monto}
                                            onChange={(e) => setFormData({ ...formData, monto: e.target.value })}
                                            required
                                            placeholder="0.00"
                                        />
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

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="id_metodo_pago">Método de Pago</Label>
                                        <Select
                                            value={formData.id_metodo_pago?.toString()}
                                            onValueChange={(value) => setFormData({ ...formData, id_metodo_pago: parseInt(value) })}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Seleccionar método" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {metodosPago.map((metodo) => (
                                                    <SelectItem key={metodo.id_metodo_pago} value={metodo.id_metodo_pago.toString()}>
                                                        {metodo.nombre}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="id_estado_pago">Estado de Pago</Label>
                                        <Select
                                            value={formData.id_estado_pago?.toString()}
                                            onValueChange={(value) => setFormData({ ...formData, id_estado_pago: parseInt(value) })}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Seleccionar estado" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {estadosPago.map((estado) => (
                                                    <SelectItem key={estado.id_estado_pago} value={estado.id_estado_pago.toString()}>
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
                                    {editingPago ? "Actualizar" : "Crear"}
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
                                ¿Estás seguro de que deseas eliminar el pago #{deletingPago?.id_pago}?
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

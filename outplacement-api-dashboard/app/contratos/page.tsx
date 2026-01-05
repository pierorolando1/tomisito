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
import { Plus, Pencil, Trash2, ArrowLeft, FileText, User, Calendar } from "lucide-react"
import Link from "next/link"
import {
    contratosAPI,
    clientesAPI,
    serviciosAPI,
    Contrato,
    ContratoCreate,
    ContratoUpdate,
    Cliente,
    Servicio
} from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function ContratosPage() {
    const [contratos, setContratos] = useState<Contrato[]>([])
    const [clientes, setClientes] = useState<Cliente[]>([])
    const [servicios, setServicios] = useState<Servicio[]>([])
    const [loading, setLoading] = useState(true)
    const [dialogOpen, setDialogOpen] = useState(false)
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
    const [editingContrato, setEditingContrato] = useState<Contrato | null>(null)
    const [deletingContrato, setDeletingContrato] = useState<Contrato | null>(null)
    const { toast } = useToast()

    const [formData, setFormData] = useState<ContratoCreate>({
        dni_cliente: "",
        fecha_inicio: new Date().toISOString().split('T')[0],
        fecha_fin: undefined,
        id_servicio: undefined,
    })

    useEffect(() => {
        loadData()
    }, [])

    async function loadData() {
        try {
            setLoading(true)
            const [contratosData, clientesData, serviciosData] = await Promise.all([
                contratosAPI.list(),
                clientesAPI.list(),
                serviciosAPI.list(),
            ])
            setContratos(contratosData)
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

    // Filtrar clientes que ya tienen contrato (relación 1:1)
    function getAvailableClientes() {
        const clientesConContrato = contratos.map(c => c.dni_cliente)
        return clientes.filter(c =>
            !clientesConContrato.includes(c.dni_cliente) ||
            (editingContrato && editingContrato.dni_cliente === c.dni_cliente)
        )
    }

    function handleCreate() {
        setEditingContrato(null)
        setFormData({
            dni_cliente: "",
            fecha_inicio: new Date().toISOString().split('T')[0],
            fecha_fin: undefined,
            id_servicio: undefined,
        })
        setDialogOpen(true)
    }

    function handleEdit(contrato: Contrato) {
        setEditingContrato(contrato)
        setFormData({
            dni_cliente: contrato.dni_cliente,
            fecha_inicio: contrato.fecha_inicio,
            fecha_fin: contrato.fecha_fin || undefined,
            id_servicio: contrato.id_servicio,
        })
        setDialogOpen(true)
    }

    function handleDelete(contrato: Contrato) {
        setDeletingContrato(contrato)
        setDeleteDialogOpen(true)
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        try {
            if (editingContrato) {
                const updateData: ContratoUpdate = {
                    fecha_inicio: formData.fecha_inicio,
                    fecha_fin: formData.fecha_fin || undefined,
                    id_servicio: formData.id_servicio,
                }
                await contratosAPI.update(editingContrato.id_contrato, updateData)
                toast({
                    title: "Éxito",
                    description: "Contrato actualizado correctamente",
                })
            } else {
                await contratosAPI.create(formData)
                toast({
                    title: "Éxito",
                    description: "Contrato creado correctamente",
                })
            }

            setDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo guardar el contrato",
                variant: "destructive",
            })
        }
    }

    async function confirmDelete() {
        if (!deletingContrato) return

        try {
            await contratosAPI.delete(deletingContrato.id_contrato)
            toast({
                title: "Éxito",
                description: "Contrato eliminado correctamente",
            })
            setDeleteDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo eliminar el contrato",
                variant: "destructive",
            })
        }
    }

    function getClienteNombre(dni: string) {
        const cliente = clientes.find(c => c.dni_cliente === dni)
        return cliente ? `${cliente.nombre} ${cliente.apellido_paterno}` : dni
    }

    function getServicioNombre(id?: number) {
        if (!id) return "-"
        const servicio = servicios.find(s => s.id_servicio === id)
        return servicio?.numero || `Servicio #${id}`
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-amber-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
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
                            <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                                <FileText className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold tracking-tight">Contratos</h1>
                                <p className="text-muted-foreground">
                                    Gestiona contratos de clientes (1:1 con Cliente)
                                </p>
                            </div>
                        </div>
                        <Button onClick={handleCreate} className="gap-2 shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Nuevo Contrato
                        </Button>
                    </div>
                </div>

                <Card className="border-border/50 bg-card/50 backdrop-blur">
                    <CardHeader>
                        <CardTitle>Lista de Contratos</CardTitle>
                        <CardDescription>
                            {contratos.length} contrato{contratos.length !== 1 ? 's' : ''} registrado{contratos.length !== 1 ? 's' : ''}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-12 text-muted-foreground">
                                Cargando contratos...
                            </div>
                        ) : contratos.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                No hay contratos registrados
                            </div>
                        ) : (
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>ID</TableHead>
                                            <TableHead>Cliente</TableHead>
                                            <TableHead>Servicio</TableHead>
                                            <TableHead>Fecha Inicio</TableHead>
                                            <TableHead>Fecha Fin</TableHead>
                                            <TableHead className="text-right">Acciones</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {contratos.map((contrato) => (
                                            <TableRow key={contrato.id_contrato}>
                                                <TableCell className="font-medium">{contrato.id_contrato}</TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <User className="w-4 h-4 text-muted-foreground" />
                                                        {getClienteNombre(contrato.dni_cliente)}
                                                    </div>
                                                </TableCell>
                                                <TableCell>{getServicioNombre(contrato.id_servicio)}</TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <Calendar className="w-4 h-4 text-muted-foreground" />
                                                        {new Date(contrato.fecha_inicio).toLocaleDateString('es-PE')}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    {contrato.fecha_fin
                                                        ? new Date(contrato.fecha_fin).toLocaleDateString('es-PE')
                                                        : "-"
                                                    }
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleEdit(contrato)}
                                                        >
                                                            <Pencil className="w-4 h-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleDelete(contrato)}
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
                                    {editingContrato ? "Editar Contrato" : "Nuevo Contrato"}
                                </DialogTitle>
                                <DialogDescription>
                                    {editingContrato
                                        ? "Actualiza la información del contrato"
                                        : "Cada cliente puede tener solo un contrato (relación 1:1)."}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="grid gap-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="dni_cliente">Cliente * (1:1)</Label>
                                    <Select
                                        value={formData.dni_cliente}
                                        onValueChange={(value) => setFormData({ ...formData, dni_cliente: value })}
                                        disabled={!!editingContrato}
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
                                    <p className="text-xs text-muted-foreground">Solo clientes sin contrato asignado</p>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="id_servicio">Servicio/Programa</Label>
                                    <Select
                                        value={formData.id_servicio?.toString()}
                                        onValueChange={(value) => setFormData({ ...formData, id_servicio: parseInt(value) })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Seleccionar servicio" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {servicios.map((servicio) => (
                                                <SelectItem key={servicio.id_servicio} value={servicio.id_servicio.toString()}>
                                                    {servicio.numero || `Servicio #${servicio.id_servicio}`}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="fecha_inicio">Fecha Inicio *</Label>
                                        <Input
                                            id="fecha_inicio"
                                            type="date"
                                            value={formData.fecha_inicio}
                                            onChange={(e) => setFormData({ ...formData, fecha_inicio: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="fecha_fin">Fecha Fin</Label>
                                        <Input
                                            id="fecha_fin"
                                            type="date"
                                            value={formData.fecha_fin || ""}
                                            onChange={(e) => setFormData({ ...formData, fecha_fin: e.target.value || undefined })}
                                        />
                                    </div>
                                </div>
                            </div>

                            <DialogFooter>
                                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                                    Cancelar
                                </Button>
                                <Button type="submit">
                                    {editingContrato ? "Actualizar" : "Crear"}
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
                                ¿Estás seguro de que deseas eliminar el contrato #{deletingContrato?.id_contrato}?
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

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
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Plus, Pencil, Trash2, ArrowLeft, Mail, Phone, FileText } from "lucide-react"
import Link from "next/link"
import { clientesAPI, Cliente, ClienteCreate, ClienteUpdate } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function ClientesPage() {
    const [clientes, setClientes] = useState<Cliente[]>([])
    const [loading, setLoading] = useState(true)
    const [dialogOpen, setDialogOpen] = useState(false)
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
    const [editingCliente, setEditingCliente] = useState<Cliente | null>(null)
    const [deletingCliente, setDeletingCliente] = useState<Cliente | null>(null)
    const { toast } = useToast()

    const [formData, setFormData] = useState<ClienteCreate>({
        dni_cliente: "",
        nombre: "",
        apellido_paterno: "",
        apellido_materno: "",
        correo: "",
        telefono: "",
        cv_url: "",
    })

    useEffect(() => {
        loadClientes()
    }, [])

    async function loadClientes() {
        try {
            setLoading(true)
            const data = await clientesAPI.list()
            setClientes(data)
        } catch (error) {
            toast({
                title: "Error",
                description: "No se pudieron cargar los clientes",
                variant: "destructive",
            })
        } finally {
            setLoading(false)
        }
    }

    function handleCreate() {
        setEditingCliente(null)
        setFormData({
            dni_cliente: "",
            nombre: "",
            apellido_paterno: "",
            apellido_materno: "",
            correo: "",
            telefono: "",
            cv_url: "",
        })
        setDialogOpen(true)
    }

    function handleEdit(cliente: Cliente) {
        setEditingCliente(cliente)
        setFormData(cliente)
        setDialogOpen(true)
    }

    function handleDelete(cliente: Cliente) {
        setDeletingCliente(cliente)
        setDeleteDialogOpen(true)
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        try {
            if (editingCliente) {
                const updateData: ClienteUpdate = {
                    nombre: formData.nombre,
                    apellido_paterno: formData.apellido_paterno,
                    apellido_materno: formData.apellido_materno,
                    correo: formData.correo,
                    telefono: formData.telefono || undefined,
                    cv_url: formData.cv_url || undefined,
                }
                await clientesAPI.update(editingCliente.dni_cliente, updateData)
                toast({
                    title: "Éxito",
                    description: "Cliente actualizado correctamente",
                })
            } else {
                await clientesAPI.create(formData)
                toast({
                    title: "Éxito",
                    description: "Cliente creado correctamente",
                })
            }

            setDialogOpen(false)
            loadClientes()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo guardar el cliente",
                variant: "destructive",
            })
        }
    }

    async function confirmDelete() {
        if (!deletingCliente) return

        try {
            await clientesAPI.delete(deletingCliente.dni_cliente)
            toast({
                title: "Éxito",
                description: "Cliente eliminado correctamente",
            })
            setDeleteDialogOpen(false)
            loadClientes()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo eliminar el cliente",
                variant: "destructive",
            })
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
            <div className="container mx-auto px-6 py-8">
                {/* Header */}
                <div className="mb-8">
                    <Link href="/">
                        <Button variant="ghost" className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Volver al Dashboard
                        </Button>
                    </Link>

                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold tracking-tight mb-2">Clientes</h1>
                            <p className="text-muted-foreground">
                                Gestiona los clientes del sistema de outplacement
                            </p>
                        </div>
                        <Button onClick={handleCreate} className="gap-2 shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Nuevo Cliente
                        </Button>
                    </div>
                </div>

                {/* Table Card */}
                <Card className="border-border/50 bg-card/50 backdrop-blur">
                    <CardHeader>
                        <CardTitle>Lista de Clientes</CardTitle>
                        <CardDescription>
                            {clientes.length} cliente{clientes.length !== 1 ? 's' : ''} registrado{clientes.length !== 1 ? 's' : ''}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-12 text-muted-foreground">
                                Cargando clientes...
                            </div>
                        ) : clientes.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                No hay clientes registrados
                            </div>
                        ) : (
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>DNI</TableHead>
                                            <TableHead>Nombre Completo</TableHead>
                                            <TableHead>Correo</TableHead>
                                            <TableHead>Teléfono</TableHead>
                                            <TableHead className="text-right">Acciones</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {clientes.map((cliente) => (
                                            <TableRow key={cliente.dni_cliente}>
                                                <TableCell className="font-medium">{cliente.dni_cliente}</TableCell>
                                                <TableCell>
                                                    {cliente.nombre} {cliente.apellido_paterno} {cliente.apellido_materno}
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <Mail className="w-4 h-4 text-muted-foreground" />
                                                        {cliente.correo}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    {cliente.telefono ? (
                                                        <div className="flex items-center gap-2">
                                                            <Phone className="w-4 h-4 text-muted-foreground" />
                                                            {cliente.telefono}
                                                        </div>
                                                    ) : (
                                                        <span className="text-muted-foreground">-</span>
                                                    )}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleEdit(cliente)}
                                                        >
                                                            <Pencil className="w-4 h-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleDelete(cliente)}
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

                {/* Create/Edit Dialog */}
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogContent className="sm:max-w-[600px]">
                        <form onSubmit={handleSubmit}>
                            <DialogHeader>
                                <DialogTitle>
                                    {editingCliente ? "Editar Cliente" : "Nuevo Cliente"}
                                </DialogTitle>
                                <DialogDescription>
                                    {editingCliente
                                        ? "Actualiza la información del cliente"
                                        : "Completa los datos del nuevo cliente"}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="dni_cliente">DNI *</Label>
                                        <Input
                                            id="dni_cliente"
                                            value={formData.dni_cliente}
                                            onChange={(e) => setFormData({ ...formData, dni_cliente: e.target.value })}
                                            maxLength={8}
                                            required
                                            disabled={!!editingCliente}
                                            placeholder="12345678"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="telefono">Teléfono</Label>
                                        <Input
                                            id="telefono"
                                            value={formData.telefono}
                                            onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                                            placeholder="+51 999 999 999"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="nombre">Nombre *</Label>
                                    <Input
                                        id="nombre"
                                        value={formData.nombre}
                                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                                        required
                                        placeholder="Juan"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="apellido_paterno">Apellido Paterno *</Label>
                                        <Input
                                            id="apellido_paterno"
                                            value={formData.apellido_paterno}
                                            onChange={(e) => setFormData({ ...formData, apellido_paterno: e.target.value })}
                                            required
                                            placeholder="Pérez"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="apellido_materno">Apellido Materno *</Label>
                                        <Input
                                            id="apellido_materno"
                                            value={formData.apellido_materno}
                                            onChange={(e) => setFormData({ ...formData, apellido_materno: e.target.value })}
                                            required
                                            placeholder="García"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="correo">Correo Electrónico *</Label>
                                    <Input
                                        id="correo"
                                        type="email"
                                        value={formData.correo}
                                        onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                                        required
                                        placeholder="juan.perez@example.com"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="cv_url">URL del CV</Label>
                                    <Input
                                        id="cv_url"
                                        type="url"
                                        value={formData.cv_url}
                                        onChange={(e) => setFormData({ ...formData, cv_url: e.target.value })}
                                        placeholder="https://example.com/cv.pdf"
                                    />
                                </div>
                            </div>

                            <DialogFooter>
                                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                                    Cancelar
                                </Button>
                                <Button type="submit">
                                    {editingCliente ? "Actualizar" : "Crear"}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* Delete Confirmation Dialog */}
                <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Confirmar Eliminación</DialogTitle>
                            <DialogDescription>
                                ¿Estás seguro de que deseas eliminar al cliente{" "}
                                <strong>
                                    {deletingCliente?.nombre} {deletingCliente?.apellido_paterno}
                                </strong>?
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

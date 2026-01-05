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
import { Textarea } from "@/components/ui/textarea"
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
import { Plus, Pencil, Trash2, ArrowLeft, Building2, Phone, MapPin } from "lucide-react"
import Link from "next/link"
import { empresasAPI, catalogosAPI, Empresa, EmpresaCreate, EmpresaUpdate, TipoEmpresa, SectorLaboral } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function EmpresasPage() {
    const [empresas, setEmpresas] = useState<Empresa[]>([])
    const [tiposEmpresa, setTiposEmpresa] = useState<TipoEmpresa[]>([])
    const [sectores, setSectores] = useState<SectorLaboral[]>([])
    const [loading, setLoading] = useState(true)
    const [dialogOpen, setDialogOpen] = useState(false)
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
    const [editingEmpresa, setEditingEmpresa] = useState<Empresa | null>(null)
    const [deletingEmpresa, setDeletingEmpresa] = useState<Empresa | null>(null)
    const { toast } = useToast()

    const [formData, setFormData] = useState<EmpresaCreate>({
        ruc_empresa: "",
        nombre: "",
        contacto: "",
        direccion: "",
        telefono: "",
        id_tipo_empresa: undefined,
        id_sector_empresa: undefined,
    })

    useEffect(() => {
        loadData()
    }, [])

    async function loadData() {
        try {
            setLoading(true)
            const [empresasData, tiposData, sectoresData] = await Promise.all([
                empresasAPI.list(),
                catalogosAPI.tiposEmpresa.list(),
                catalogosAPI.sectoresLaborales.list(),
            ])
            setEmpresas(empresasData)
            setTiposEmpresa(tiposData)
            setSectores(sectoresData)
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
        setEditingEmpresa(null)
        setFormData({
            ruc_empresa: "",
            nombre: "",
            contacto: "",
            direccion: "",
            telefono: "",
            id_tipo_empresa: undefined,
            id_sector_empresa: undefined,
        })
        setDialogOpen(true)
    }

    function handleEdit(empresa: Empresa) {
        setEditingEmpresa(empresa)
        setFormData(empresa)
        setDialogOpen(true)
    }

    function handleDelete(empresa: Empresa) {
        setDeletingEmpresa(empresa)
        setDeleteDialogOpen(true)
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        try {
            if (editingEmpresa) {
                const updateData: EmpresaUpdate = {
                    nombre: formData.nombre,
                    contacto: formData.contacto || undefined,
                    direccion: formData.direccion || undefined,
                    telefono: formData.telefono || undefined,
                    id_tipo_empresa: formData.id_tipo_empresa,
                    id_sector_empresa: formData.id_sector_empresa,
                }
                await empresasAPI.update(editingEmpresa.ruc_empresa, updateData)
                toast({
                    title: "Éxito",
                    description: "Empresa actualizada correctamente",
                })
            } else {
                await empresasAPI.create(formData)
                toast({
                    title: "Éxito",
                    description: "Empresa creada correctamente",
                })
            }

            setDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo guardar la empresa",
                variant: "destructive",
            })
        }
    }

    async function confirmDelete() {
        if (!deletingEmpresa) return

        try {
            await empresasAPI.delete(deletingEmpresa.ruc_empresa)
            toast({
                title: "Éxito",
                description: "Empresa eliminada correctamente",
            })
            setDeleteDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo eliminar la empresa",
                variant: "destructive",
            })
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
            <div className="container mx-auto px-6 py-8">
                <div className="mb-8">
                    <Link href="/">
                        <Button variant="ghost" className="mb-4">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Volver al Dashboard
                        </Button>
                    </Link>

                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold tracking-tight mb-2">Empresas</h1>
                            <p className="text-muted-foreground">
                                Gestiona las empresas asociadas al sistema
                            </p>
                        </div>
                        <Button onClick={handleCreate} className="gap-2 shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Nueva Empresa
                        </Button>
                    </div>
                </div>

                <Card className="border-border/50 bg-card/50 backdrop-blur">
                    <CardHeader>
                        <CardTitle>Lista de Empresas</CardTitle>
                        <CardDescription>
                            {empresas.length} empresa{empresas.length !== 1 ? 's' : ''} registrada{empresas.length !== 1 ? 's' : ''}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-12 text-muted-foreground">
                                Cargando empresas...
                            </div>
                        ) : empresas.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                No hay empresas registradas
                            </div>
                        ) : (
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>RUC</TableHead>
                                            <TableHead>Nombre</TableHead>
                                            <TableHead>Contacto</TableHead>
                                            <TableHead>Teléfono</TableHead>
                                            <TableHead className="text-right">Acciones</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {empresas.map((empresa) => (
                                            <TableRow key={empresa.ruc_empresa}>
                                                <TableCell className="font-medium">{empresa.ruc_empresa}</TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <Building2 className="w-4 h-4 text-muted-foreground" />
                                                        {empresa.nombre}
                                                    </div>
                                                </TableCell>
                                                <TableCell>{empresa.contacto || "-"}</TableCell>
                                                <TableCell>
                                                    {empresa.telefono ? (
                                                        <div className="flex items-center gap-2">
                                                            <Phone className="w-4 h-4 text-muted-foreground" />
                                                            {empresa.telefono}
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
                                                            onClick={() => handleEdit(empresa)}
                                                        >
                                                            <Pencil className="w-4 h-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleDelete(empresa)}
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
                                    {editingEmpresa ? "Editar Empresa" : "Nueva Empresa"}
                                </DialogTitle>
                                <DialogDescription>
                                    {editingEmpresa
                                        ? "Actualiza la información de la empresa"
                                        : "Completa los datos de la nueva empresa"}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="ruc_empresa">RUC *</Label>
                                        <Input
                                            id="ruc_empresa"
                                            value={formData.ruc_empresa}
                                            onChange={(e) => setFormData({ ...formData, ruc_empresa: e.target.value })}
                                            minLength={11}
                                            required
                                            disabled={!!editingEmpresa}
                                            placeholder="20123456789"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="telefono">Teléfono</Label>
                                        <Input
                                            id="telefono"
                                            value={formData.telefono}
                                            onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                                            placeholder="+51 1 234 5678"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="nombre">Nombre de la Empresa *</Label>
                                    <Input
                                        id="nombre"
                                        value={formData.nombre}
                                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                                        required
                                        placeholder="Empresa SAC"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="contacto">Persona de Contacto</Label>
                                    <Input
                                        id="contacto"
                                        value={formData.contacto}
                                        onChange={(e) => setFormData({ ...formData, contacto: e.target.value })}
                                        placeholder="Juan Pérez"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="direccion">Dirección</Label>
                                    <Textarea
                                        id="direccion"
                                        value={formData.direccion}
                                        onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                                        placeholder="Av. Principal 123, Lima"
                                        rows={3}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="id_tipo_empresa">Tipo de Empresa</Label>
                                        <Select
                                            value={formData.id_tipo_empresa?.toString()}
                                            onValueChange={(value) => setFormData({ ...formData, id_tipo_empresa: parseInt(value) })}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Seleccionar tipo" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {tiposEmpresa.map((tipo) => (
                                                    <SelectItem key={tipo.id_tipo_empresa} value={tipo.id_tipo_empresa.toString()}>
                                                        {tipo.nombre}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="id_sector_empresa">Sector</Label>
                                        <Select
                                            value={formData.id_sector_empresa?.toString()}
                                            onValueChange={(value) => setFormData({ ...formData, id_sector_empresa: parseInt(value) })}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Seleccionar sector" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {sectores.map((sector) => (
                                                    <SelectItem key={sector.id_sector_laboral} value={sector.id_sector_laboral.toString()}>
                                                        {sector.nombre}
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
                                    {editingEmpresa ? "Actualizar" : "Crear"}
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
                                ¿Estás seguro de que deseas eliminar la empresa{" "}
                                <strong>{deletingEmpresa?.nombre}</strong>?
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

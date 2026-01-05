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
import { Plus, Pencil, Trash2, ArrowLeft, Briefcase, Building2 } from "lucide-react"
import Link from "next/link"
import {
    serviciosAPI,
    empresasAPI,
    catalogosAPI,
    Servicio,
    ServicioCreate,
    ServicioUpdate,
    Empresa,
    TipoServicio
} from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function ServiciosPage() {
    const [servicios, setServicios] = useState<Servicio[]>([])
    const [empresas, setEmpresas] = useState<Empresa[]>([])
    const [tiposServicio, setTiposServicio] = useState<TipoServicio[]>([])
    const [loading, setLoading] = useState(true)
    const [dialogOpen, setDialogOpen] = useState(false)
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
    const [editingServicio, setEditingServicio] = useState<Servicio | null>(null)
    const [deletingServicio, setDeletingServicio] = useState<Servicio | null>(null)
    const { toast } = useToast()

    const [formData, setFormData] = useState<ServicioCreate>({
        numero: "",
        duracion: "",
        id_tipo_servicio: undefined,
        ruc_empresa: undefined,
    })

    useEffect(() => {
        loadData()
    }, [])

    async function loadData() {
        try {
            setLoading(true)
            const [serviciosData, empresasData, tiposData] = await Promise.all([
                serviciosAPI.list(),
                empresasAPI.list(),
                catalogosAPI.tiposServicio.list(),
            ])
            setServicios(serviciosData)
            setEmpresas(empresasData)
            setTiposServicio(tiposData)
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

    // Filtrar empresas que ya tienen servicio asignado (relación 1:1)
    function getAvailableEmpresas() {
        const empresasConServicio = servicios
            .filter(s => s.ruc_empresa)
            .map(s => s.ruc_empresa)
        return empresas.filter(e =>
            !empresasConServicio.includes(e.ruc_empresa) ||
            (editingServicio && editingServicio.ruc_empresa === e.ruc_empresa)
        )
    }

    function handleCreate() {
        setEditingServicio(null)
        setFormData({
            numero: "",
            duracion: "",
            id_tipo_servicio: undefined,
            ruc_empresa: undefined,
        })
        setDialogOpen(true)
    }

    function handleEdit(servicio: Servicio) {
        setEditingServicio(servicio)
        setFormData({
            numero: servicio.numero || "",
            duracion: servicio.duracion || "",
            id_tipo_servicio: servicio.id_tipo_servicio,
            ruc_empresa: servicio.ruc_empresa,
        })
        setDialogOpen(true)
    }

    function handleDelete(servicio: Servicio) {
        setDeletingServicio(servicio)
        setDeleteDialogOpen(true)
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        try {
            if (editingServicio) {
                const updateData: ServicioUpdate = {
                    numero: formData.numero || undefined,
                    duracion: formData.duracion || undefined,
                    id_tipo_servicio: formData.id_tipo_servicio,
                    ruc_empresa: formData.ruc_empresa,
                }
                await serviciosAPI.update(editingServicio.id_servicio, updateData)
                toast({
                    title: "Éxito",
                    description: "Servicio actualizado correctamente",
                })
            } else {
                await serviciosAPI.create(formData)
                toast({
                    title: "Éxito",
                    description: "Servicio creado correctamente",
                })
            }

            setDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo guardar el servicio",
                variant: "destructive",
            })
        }
    }

    async function confirmDelete() {
        if (!deletingServicio) return

        try {
            await serviciosAPI.delete(deletingServicio.id_servicio)
            toast({
                title: "Éxito",
                description: "Servicio eliminado correctamente",
            })
            setDeleteDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo eliminar el servicio",
                variant: "destructive",
            })
        }
    }

    function getEmpresaNombre(ruc?: string) {
        if (!ruc) return "-"
        const empresa = empresas.find(e => e.ruc_empresa === ruc)
        return empresa?.nombre || ruc
    }

    function getTipoNombre(id?: number) {
        if (!id) return "-"
        const tipo = tiposServicio.find(t => t.id_tipo_servicio === id)
        return tipo?.nombre || "Desconocido"
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-emerald-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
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
                            <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                                <Briefcase className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold tracking-tight">Servicios/Programas</h1>
                                <p className="text-muted-foreground">
                                    Gestiona programas de outplacement (1:1 con Empresa)
                                </p>
                            </div>
                        </div>
                        <Button onClick={handleCreate} className="gap-2 shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Nuevo Servicio
                        </Button>
                    </div>
                </div>

                <Card className="border-border/50 bg-card/50 backdrop-blur">
                    <CardHeader>
                        <CardTitle>Lista de Servicios</CardTitle>
                        <CardDescription>
                            {servicios.length} servicio{servicios.length !== 1 ? 's' : ''} registrado{servicios.length !== 1 ? 's' : ''}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-12 text-muted-foreground">
                                Cargando servicios...
                            </div>
                        ) : servicios.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                No hay servicios registrados
                            </div>
                        ) : (
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>ID</TableHead>
                                            <TableHead>Número</TableHead>
                                            <TableHead>Empresa</TableHead>
                                            <TableHead>Tipo</TableHead>
                                            <TableHead>Duración</TableHead>
                                            <TableHead className="text-right">Acciones</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {servicios.map((servicio) => (
                                            <TableRow key={servicio.id_servicio}>
                                                <TableCell className="font-medium">{servicio.id_servicio}</TableCell>
                                                <TableCell>{servicio.numero || "-"}</TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <Building2 className="w-4 h-4 text-muted-foreground" />
                                                        {getEmpresaNombre(servicio.ruc_empresa)}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">{getTipoNombre(servicio.id_tipo_servicio)}</Badge>
                                                </TableCell>
                                                <TableCell>{servicio.duracion || "-"}</TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleEdit(servicio)}
                                                        >
                                                            <Pencil className="w-4 h-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleDelete(servicio)}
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
                                    {editingServicio ? "Editar Servicio" : "Nuevo Servicio"}
                                </DialogTitle>
                                <DialogDescription>
                                    {editingServicio
                                        ? "Actualiza la información del servicio"
                                        : "Cada servicio/programa está asociado a una única empresa (relación 1:1)."}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="numero">Número/Código</Label>
                                        <Input
                                            id="numero"
                                            value={formData.numero}
                                            onChange={(e) => setFormData({ ...formData, numero: e.target.value })}
                                            placeholder="PROG-001"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="duracion">Duración</Label>
                                        <Input
                                            id="duracion"
                                            value={formData.duracion}
                                            onChange={(e) => setFormData({ ...formData, duracion: e.target.value })}
                                            placeholder="3 meses"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="ruc_empresa">Empresa * (1:1)</Label>
                                    <Select
                                        value={formData.ruc_empresa}
                                        onValueChange={(value) => setFormData({ ...formData, ruc_empresa: value })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Seleccionar empresa" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {getAvailableEmpresas().map((empresa) => (
                                                <SelectItem key={empresa.ruc_empresa} value={empresa.ruc_empresa}>
                                                    {empresa.nombre} ({empresa.ruc_empresa})
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <p className="text-xs text-muted-foreground">Solo empresas sin servicio asignado</p>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="id_tipo_servicio">Tipo de Servicio</Label>
                                    <Select
                                        value={formData.id_tipo_servicio?.toString()}
                                        onValueChange={(value) => setFormData({ ...formData, id_tipo_servicio: parseInt(value) })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Seleccionar tipo" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {tiposServicio.map((tipo) => (
                                                <SelectItem key={tipo.id_tipo_servicio} value={tipo.id_tipo_servicio.toString()}>
                                                    {tipo.nombre}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <DialogFooter>
                                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                                    Cancelar
                                </Button>
                                <Button type="submit">
                                    {editingServicio ? "Actualizar" : "Crear"}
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
                                ¿Estás seguro de que deseas eliminar el servicio #{deletingServicio?.id_servicio}?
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

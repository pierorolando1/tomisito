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
import { Badge } from "@/components/ui/badge"
import { Plus, Pencil, Trash2, ArrowLeft, BriefcaseIcon, Calendar } from "lucide-react"
import Link from "next/link"
import { ofertasAPI, empresasAPI, catalogosAPI, OfertaLaboral, OfertaLaboralCreate, OfertaLaboralUpdate, Empresa, SectorLaboral } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function OfertasPage() {
    const [ofertas, setOfertas] = useState<OfertaLaboral[]>([])
    const [empresas, setEmpresas] = useState<Empresa[]>([])
    const [sectores, setSectores] = useState<SectorLaboral[]>([])
    const [loading, setLoading] = useState(true)
    const [dialogOpen, setDialogOpen] = useState(false)
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
    const [editingOferta, setEditingOferta] = useState<OfertaLaboral | null>(null)
    const [deletingOferta, setDeletingOferta] = useState<OfertaLaboral | null>(null)
    const { toast } = useToast()

    const [formData, setFormData] = useState<OfertaLaboralCreate>({
        puesto: "",
        descripcion: "",
        fecha_publicacion: new Date().toISOString().split('T')[0],
        ruc_empresa: undefined,
        id_sector_laboral: undefined,
    })

    useEffect(() => {
        loadData()
    }, [])

    async function loadData() {
        try {
            setLoading(true)
            const [ofertasData, empresasData, sectoresData] = await Promise.all([
                ofertasAPI.list(),
                empresasAPI.list(),
                catalogosAPI.sectoresLaborales.list(),
            ])
            setOfertas(ofertasData)
            setEmpresas(empresasData)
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
        setEditingOferta(null)
        setFormData({
            puesto: "",
            descripcion: "",
            fecha_publicacion: new Date().toISOString().split('T')[0],
            ruc_empresa: undefined,
            id_sector_laboral: undefined,
        })
        setDialogOpen(true)
    }

    function handleEdit(oferta: OfertaLaboral) {
        setEditingOferta(oferta)
        setFormData(oferta)
        setDialogOpen(true)
    }

    function handleDelete(oferta: OfertaLaboral) {
        setDeletingOferta(oferta)
        setDeleteDialogOpen(true)
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        try {
            if (editingOferta) {
                const updateData: OfertaLaboralUpdate = {
                    puesto: formData.puesto,
                    descripcion: formData.descripcion || undefined,
                    fecha_publicacion: formData.fecha_publicacion,
                    ruc_empresa: formData.ruc_empresa,
                    id_sector_laboral: formData.id_sector_laboral,
                }
                await ofertasAPI.update(editingOferta.id_oferta, updateData)
                toast({
                    title: "Éxito",
                    description: "Oferta actualizada correctamente",
                })
            } else {
                await ofertasAPI.create(formData)
                toast({
                    title: "Éxito",
                    description: "Oferta creada correctamente",
                })
            }

            setDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo guardar la oferta",
                variant: "destructive",
            })
        }
    }

    async function confirmDelete() {
        if (!deletingOferta) return

        try {
            await ofertasAPI.delete(deletingOferta.id_oferta)
            toast({
                title: "Éxito",
                description: "Oferta eliminada correctamente",
            })
            setDeleteDialogOpen(false)
            loadData()
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "No se pudo eliminar la oferta",
                variant: "destructive",
            })
        }
    }

    function getEmpresaNombre(ruc?: string) {
        if (!ruc) return "Sin empresa"
        const empresa = empresas.find(e => e.ruc_empresa === ruc)
        return empresa?.nombre || ruc
    }

    function getSectorNombre(id?: number) {
        if (!id) return "Sin sector"
        const sector = sectores.find(s => s.id_sector_laboral === id)
        return sector?.nombre || "Desconocido"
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

                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold tracking-tight mb-2">Ofertas Laborales</h1>
                            <p className="text-muted-foreground">
                                Gestiona las ofertas de trabajo disponibles
                            </p>
                        </div>
                        <Button onClick={handleCreate} className="gap-2 shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" />
                            Nueva Oferta
                        </Button>
                    </div>
                </div>

                <Card className="border-border/50 bg-card/50 backdrop-blur">
                    <CardHeader>
                        <CardTitle>Lista de Ofertas</CardTitle>
                        <CardDescription>
                            {ofertas.length} oferta{ofertas.length !== 1 ? 's' : ''} disponible{ofertas.length !== 1 ? 's' : ''}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {loading ? (
                            <div className="text-center py-12 text-muted-foreground">
                                Cargando ofertas...
                            </div>
                        ) : ofertas.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                No hay ofertas registradas
                            </div>
                        ) : (
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Puesto</TableHead>
                                            <TableHead>Empresa</TableHead>
                                            <TableHead>Sector</TableHead>
                                            <TableHead>Fecha Publicación</TableHead>
                                            <TableHead className="text-right">Acciones</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {ofertas.map((oferta) => (
                                            <TableRow key={oferta.id_oferta}>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <BriefcaseIcon className="w-4 h-4 text-muted-foreground" />
                                                        <div>
                                                            <div className="font-medium">{oferta.puesto}</div>
                                                            {oferta.descripcion && (
                                                                <div className="text-xs text-muted-foreground line-clamp-1">
                                                                    {oferta.descripcion}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>{getEmpresaNombre(oferta.ruc_empresa)}</TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">{getSectorNombre(oferta.id_sector_laboral)}</Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <Calendar className="w-4 h-4 text-muted-foreground" />
                                                        {new Date(oferta.fecha_publicacion).toLocaleDateString('es-PE')}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleEdit(oferta)}
                                                        >
                                                            <Pencil className="w-4 h-4" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => handleDelete(oferta)}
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
                                    {editingOferta ? "Editar Oferta" : "Nueva Oferta"}
                                </DialogTitle>
                                <DialogDescription>
                                    {editingOferta
                                        ? "Actualiza la información de la oferta laboral"
                                        : "Completa los datos de la nueva oferta laboral"}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="grid gap-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="puesto">Puesto *</Label>
                                    <Input
                                        id="puesto"
                                        value={formData.puesto}
                                        onChange={(e) => setFormData({ ...formData, puesto: e.target.value })}
                                        required
                                        placeholder="Desarrollador Full Stack"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="descripcion">Descripción</Label>
                                    <Textarea
                                        id="descripcion"
                                        value={formData.descripcion}
                                        onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                                        placeholder="Descripción detallada del puesto..."
                                        rows={4}
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="fecha_publicacion">Fecha de Publicación *</Label>
                                        <Input
                                            id="fecha_publicacion"
                                            type="date"
                                            value={formData.fecha_publicacion}
                                            onChange={(e) => setFormData({ ...formData, fecha_publicacion: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="id_sector_laboral">Sector Laboral</Label>
                                        <Select
                                            value={formData.id_sector_laboral?.toString()}
                                            onValueChange={(value) => setFormData({ ...formData, id_sector_laboral: parseInt(value) })}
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

                                <div className="space-y-2">
                                    <Label htmlFor="ruc_empresa">Empresa</Label>
                                    <Select
                                        value={formData.ruc_empresa}
                                        onValueChange={(value) => setFormData({ ...formData, ruc_empresa: value })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Seleccionar empresa" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {empresas.map((empresa) => (
                                                <SelectItem key={empresa.ruc_empresa} value={empresa.ruc_empresa}>
                                                    {empresa.nombre}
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
                                    {editingOferta ? "Actualizar" : "Crear"}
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
                                ¿Estás seguro de que deseas eliminar la oferta{" "}
                                <strong>{deletingOferta?.puesto}</strong>?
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

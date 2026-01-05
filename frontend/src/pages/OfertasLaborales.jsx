import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { DeleteDialog } from '@/components/DeleteDialog';
import { ofertasAPI, empresasAPI, catalogosAPI } from '@/services/api';

export function OfertasLaborales() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedOferta, setSelectedOferta] = useState(null);
    const [formData, setFormData] = useState({
        puesto: '',
        descripcion: '',
        fecha_publicacion: new Date().toISOString().split('T')[0],
        ruc_empresa: '',
        id_sector_laboral: '',
    });

    const { toast } = useToast();
    const queryClient = useQueryClient();

    const { data: ofertas = [], isLoading } = useQuery({
        queryKey: ['ofertas'],
        queryFn: ofertasAPI.getAll,
    });

    const { data: empresas = [] } = useQuery({
        queryKey: ['empresas'],
        queryFn: empresasAPI.getAll,
    });

    const { data: sectores = [] } = useQuery({
        queryKey: ['sectores-laborales'],
        queryFn: catalogosAPI.getSectoresLaborales,
    });

    const createMutation = useMutation({
        mutationFn: ofertasAPI.create,
        onSuccess: () => {
            queryClient.invalidateQueries(['ofertas']);
            setIsDialogOpen(false);
            resetForm();
            toast({ title: 'Oferta creada', description: 'La oferta laboral ha sido creada exitosamente.' });
        },
        onError: (error) => {
            toast({ title: 'Error', description: error.message, variant: 'destructive' });
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }) => ofertasAPI.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries(['ofertas']);
            setIsDialogOpen(false);
            resetForm();
            toast({ title: 'Oferta actualizada', description: 'La oferta laboral ha sido actualizada exitosamente.' });
        },
        onError: (error) => {
            toast({ title: 'Error', description: error.message, variant: 'destructive' });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: ofertasAPI.delete,
        onSuccess: () => {
            queryClient.invalidateQueries(['ofertas']);
            setIsDeleteDialogOpen(false);
            setSelectedOferta(null);
            toast({ title: 'Oferta eliminada', description: 'La oferta laboral ha sido eliminada exitosamente.' });
        },
        onError: (error) => {
            toast({ title: 'Error', description: error.message, variant: 'destructive' });
        },
    });

    const resetForm = () => {
        setFormData({
            puesto: '',
            descripcion: '',
            fecha_publicacion: new Date().toISOString().split('T')[0],
            ruc_empresa: '',
            id_sector_laboral: '',
        });
        setSelectedOferta(null);
    };

    const handleOpenDialog = (oferta = null) => {
        if (oferta) {
            setFormData({
                ...oferta,
                fecha_publicacion: oferta.fecha_publicacion,
                ruc_empresa: oferta.ruc_empresa || '',
                id_sector_laboral: oferta.id_sector_laboral?.toString() || '',
            });
            setSelectedOferta(oferta);
        } else {
            resetForm();
        }
        setIsDialogOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const submitData = {
            ...formData,
            ruc_empresa: formData.ruc_empresa || null,
            id_sector_laboral: formData.id_sector_laboral ? parseInt(formData.id_sector_laboral) : null,
        };

        if (selectedOferta) {
            updateMutation.mutate({ id: selectedOferta.id_oferta, data: submitData });
        } else {
            createMutation.mutate(submitData);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Ofertas Laborales</h1>
                    <p className="text-slate-600">Gestión de ofertas de trabajo</p>
                </div>
                <Button onClick={() => handleOpenDialog()}>
                    <Plus className="mr-2 h-4 w-4" />
                    Nueva Oferta
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Lista de Ofertas</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <p>Cargando...</p>
                    ) : ofertas.length === 0 ? (
                        <p className="text-slate-500 italic">No hay ofertas publicadas</p>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Puesto</TableHead>
                                    <TableHead>Descripción</TableHead>
                                    <TableHead>Fecha Publicación</TableHead>
                                    <TableHead className="text-right">Acciones</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {ofertas.map((oferta) => (
                                    <TableRow key={oferta.id_oferta}>
                                        <TableCell className="font-medium">{oferta.puesto}</TableCell>
                                        <TableCell className="max-w-md truncate">{oferta.descripcion || '-'}</TableCell>
                                        <TableCell>{new Date(oferta.fecha_publicacion).toLocaleDateString('es-PE')}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button variant="outline" size="sm" onClick={() => handleOpenDialog(oferta)}>
                                                    <Pencil className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => {
                                                        setSelectedOferta(oferta);
                                                        setIsDeleteDialogOpen(true);
                                                    }}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>{selectedOferta ? 'Editar Oferta' : 'Nueva Oferta'}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2 space-y-2">
                                <Label htmlFor="puesto">Puesto *</Label>
                                <Input
                                    id="puesto"
                                    value={formData.puesto}
                                    onChange={(e) => setFormData({ ...formData, puesto: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="col-span-2 space-y-2">
                                <Label htmlFor="descripcion">Descripción</Label>
                                <Textarea
                                    id="descripcion"
                                    value={formData.descripcion}
                                    onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                                    rows={4}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="fecha_publicacion">Fecha Publicación *</Label>
                                <Input
                                    id="fecha_publicacion"
                                    type="date"
                                    value={formData.fecha_publicacion}
                                    onChange={(e) => setFormData({ ...formData, fecha_publicacion: e.target.value })}
                                    required
                                />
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
                            <div className="col-span-2 space-y-2">
                                <Label htmlFor="id_sector_laboral">Sector Laboral</Label>
                                <Select
                                    value={formData.id_sector_laboral}
                                    onValueChange={(value) => setFormData({ ...formData, id_sector_laboral: value })}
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
                        <div className="flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                                Cancelar
                            </Button>
                            <Button type="submit">{selectedOferta ? 'Actualizar' : 'Crear'}</Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            <DeleteDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                onConfirm={() => selectedOferta && deleteMutation.mutate(selectedOferta.id_oferta)}
                title="¿Eliminar oferta?"
                description={`¿Estás seguro de que deseas eliminar la oferta "${selectedOferta?.puesto}"?`}
            />
        </div>
    );
}

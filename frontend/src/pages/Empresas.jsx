import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { DeleteDialog } from '@/components/DeleteDialog';
import { empresasAPI, catalogosAPI } from '@/services/api';

export function Empresas() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedEmpresa, setSelectedEmpresa] = useState(null);
    const [formData, setFormData] = useState({
        ruc_empresa: '',
        nombre: '',
        contacto: '',
        direccion: '',
        telefono: '',
        id_tipo_empresa: '',
        id_sector_empresa: '',
    });

    const { toast } = useToast();
    const queryClient = useQueryClient();

    const { data: empresas = [], isLoading } = useQuery({
        queryKey: ['empresas'],
        queryFn: empresasAPI.getAll,
    });

    const { data: tiposEmpresa = [] } = useQuery({
        queryKey: ['tipos-empresa'],
        queryFn: catalogosAPI.getTiposEmpresa,
    });

    const { data: sectores = [] } = useQuery({
        queryKey: ['sectores-laborales'],
        queryFn: catalogosAPI.getSectoresLaborales,
    });

    const createMutation = useMutation({
        mutationFn: empresasAPI.create,
        onSuccess: () => {
            queryClient.invalidateQueries(['empresas']);
            setIsDialogOpen(false);
            resetForm();
            toast({
                title: 'Empresa creada',
                description: 'La empresa ha sido creada exitosamente.',
            });
        },
        onError: (error) => {
            toast({
                title: 'Error',
                description: error.message,
                variant: 'destructive',
            });
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ ruc, data }) => empresasAPI.update(ruc, data),
        onSuccess: () => {
            queryClient.invalidateQueries(['empresas']);
            setIsDialogOpen(false);
            resetForm();
            toast({
                title: 'Empresa actualizada',
                description: 'La empresa ha sido actualizada exitosamente.',
            });
        },
        onError: (error) => {
            toast({
                title: 'Error',
                description: error.message,
                variant: 'destructive',
            });
        },
    });

    const deleteMutation = useMutation({
        mutationFn: empresasAPI.delete,
        onSuccess: () => {
            queryClient.invalidateQueries(['empresas']);
            setIsDeleteDialogOpen(false);
            setSelectedEmpresa(null);
            toast({
                title: 'Empresa eliminada',
                description: 'La empresa ha sido eliminada exitosamente.',
            });
        },
        onError: (error) => {
            toast({
                title: 'Error',
                description: error.message,
                variant: 'destructive',
            });
        },
    });

    const resetForm = () => {
        setFormData({
            ruc_empresa: '',
            nombre: '',
            contacto: '',
            direccion: '',
            telefono: '',
            id_tipo_empresa: '',
            id_sector_empresa: '',
        });
        setSelectedEmpresa(null);
    };

    const handleOpenDialog = (empresa = null) => {
        if (empresa) {
            setFormData({
                ...empresa,
                id_tipo_empresa: empresa.id_tipo_empresa?.toString() || '',
                id_sector_empresa: empresa.id_sector_empresa?.toString() || '',
            });
            setSelectedEmpresa(empresa);
        } else {
            resetForm();
        }
        setIsDialogOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const submitData = {
            ...formData,
            id_tipo_empresa: formData.id_tipo_empresa ? parseInt(formData.id_tipo_empresa) : null,
            id_sector_empresa: formData.id_sector_empresa ? parseInt(formData.id_sector_empresa) : null,
        };

        if (selectedEmpresa) {
            updateMutation.mutate({ ruc: selectedEmpresa.ruc_empresa, data: submitData });
        } else {
            createMutation.mutate(submitData);
        }
    };

    const handleDelete = () => {
        if (selectedEmpresa) {
            deleteMutation.mutate(selectedEmpresa.ruc_empresa);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Empresas</h1>
                    <p className="text-slate-600">Gestión de empresas del sistema</p>
                </div>
                <Button onClick={() => handleOpenDialog()}>
                    <Plus className="mr-2 h-4 w-4" />
                    Nueva Empresa
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Lista de Empresas</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <p>Cargando...</p>
                    ) : empresas.length === 0 ? (
                        <p className="text-slate-500 italic">No hay empresas registradas</p>
                    ) : (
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
                                        <TableCell>{empresa.nombre}</TableCell>
                                        <TableCell>{empresa.contacto || '-'}</TableCell>
                                        <TableCell>{empresa.telefono || '-'}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => handleOpenDialog(empresa)}
                                                >
                                                    <Pencil className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => {
                                                        setSelectedEmpresa(empresa);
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
                        <DialogTitle>
                            {selectedEmpresa ? 'Editar Empresa' : 'Nueva Empresa'}
                        </DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="ruc_empresa">RUC *</Label>
                                <Input
                                    id="ruc_empresa"
                                    value={formData.ruc_empresa}
                                    onChange={(e) => setFormData({ ...formData, ruc_empresa: e.target.value })}
                                    placeholder="12345678901"
                                    maxLength={11}
                                    required
                                    disabled={!!selectedEmpresa}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="nombre">Nombre *</Label>
                                <Input
                                    id="nombre"
                                    value={formData.nombre}
                                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="contacto">Contacto</Label>
                                <Input
                                    id="contacto"
                                    value={formData.contacto}
                                    onChange={(e) => setFormData({ ...formData, contacto: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="telefono">Teléfono</Label>
                                <Input
                                    id="telefono"
                                    value={formData.telefono}
                                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="id_tipo_empresa">Tipo de Empresa</Label>
                                <Select
                                    value={formData.id_tipo_empresa}
                                    onValueChange={(value) => setFormData({ ...formData, id_tipo_empresa: value })}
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
                                    value={formData.id_sector_empresa}
                                    onValueChange={(value) => setFormData({ ...formData, id_sector_empresa: value })}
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
                            <div className="col-span-2 space-y-2">
                                <Label htmlFor="direccion">Dirección</Label>
                                <Input
                                    id="direccion"
                                    value={formData.direccion}
                                    onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                                Cancelar
                            </Button>
                            <Button type="submit">
                                {selectedEmpresa ? 'Actualizar' : 'Crear'}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            <DeleteDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                onConfirm={handleDelete}
                title="¿Eliminar empresa?"
                description={`¿Estás seguro de que deseas eliminar la empresa ${selectedEmpresa?.nombre}? Esta acción no se puede deshacer.`}
            />
        </div>
    );
}

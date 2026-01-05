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
import { useToast } from '@/hooks/use-toast';
import { DeleteDialog } from '@/components/DeleteDialog';
import { clientesAPI } from '@/services/api';

export function Clientes() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedCliente, setSelectedCliente] = useState(null);
    const [formData, setFormData] = useState({
        dni_cliente: '',
        nombre: '',
        apellido_paterno: '',
        apellido_materno: '',
        correo: '',
        telefono: '',
        cv_url: '',
    });

    const { toast } = useToast();
    const queryClient = useQueryClient();

    const { data: clientes = [], isLoading } = useQuery({
        queryKey: ['clientes'],
        queryFn: clientesAPI.getAll,
    });

    const createMutation = useMutation({
        mutationFn: clientesAPI.create,
        onSuccess: () => {
            queryClient.invalidateQueries(['clientes']);
            setIsDialogOpen(false);
            resetForm();
            toast({
                title: 'Cliente creado',
                description: 'El cliente ha sido creado exitosamente.',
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
        mutationFn: ({ dni, data }) => clientesAPI.update(dni, data),
        onSuccess: () => {
            queryClient.invalidateQueries(['clientes']);
            setIsDialogOpen(false);
            resetForm();
            toast({
                title: 'Cliente actualizado',
                description: 'El cliente ha sido actualizado exitosamente.',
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
        mutationFn: clientesAPI.delete,
        onSuccess: () => {
            queryClient.invalidateQueries(['clientes']);
            setIsDeleteDialogOpen(false);
            setSelectedCliente(null);
            toast({
                title: 'Cliente eliminado',
                description: 'El cliente ha sido eliminado exitosamente.',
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
            dni_cliente: '',
            nombre: '',
            apellido_paterno: '',
            apellido_materno: '',
            correo: '',
            telefono: '',
            cv_url: '',
        });
        setSelectedCliente(null);
    };

    const handleOpenDialog = (cliente = null) => {
        if (cliente) {
            setFormData(cliente);
            setSelectedCliente(cliente);
        } else {
            resetForm();
        }
        setIsDialogOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selectedCliente) {
            updateMutation.mutate({ dni: selectedCliente.dni_cliente, data: formData });
        } else {
            createMutation.mutate(formData);
        }
    };

    const handleDelete = () => {
        if (selectedCliente) {
            deleteMutation.mutate(selectedCliente.dni_cliente);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Clientes</h1>
                    <p className="text-slate-600">Gestión de clientes del sistema</p>
                </div>
                <Button onClick={() => handleOpenDialog()}>
                    <Plus className="mr-2 h-4 w-4" />
                    Nuevo Cliente
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Lista de Clientes</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <p>Cargando...</p>
                    ) : clientes.length === 0 ? (
                        <p className="text-slate-500 italic">No hay clientes registrados</p>
                    ) : (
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
                                        <TableCell>{cliente.correo}</TableCell>
                                        <TableCell>{cliente.telefono || '-'}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => handleOpenDialog(cliente)}
                                                >
                                                    <Pencil className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => {
                                                        setSelectedCliente(cliente);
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
                            {selectedCliente ? 'Editar Cliente' : 'Nuevo Cliente'}
                        </DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="dni_cliente">DNI *</Label>
                                <Input
                                    id="dni_cliente"
                                    value={formData.dni_cliente}
                                    onChange={(e) => setFormData({ ...formData, dni_cliente: e.target.value })}
                                    placeholder="12345678"
                                    maxLength={8}
                                    required
                                    disabled={!!selectedCliente}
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
                                <Label htmlFor="apellido_paterno">Apellido Paterno *</Label>
                                <Input
                                    id="apellido_paterno"
                                    value={formData.apellido_paterno}
                                    onChange={(e) => setFormData({ ...formData, apellido_paterno: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="apellido_materno">Apellido Materno *</Label>
                                <Input
                                    id="apellido_materno"
                                    value={formData.apellido_materno}
                                    onChange={(e) => setFormData({ ...formData, apellido_materno: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="correo">Correo *</Label>
                                <Input
                                    id="correo"
                                    type="email"
                                    value={formData.correo}
                                    onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                                    required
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
                            <div className="col-span-2 space-y-2">
                                <Label htmlFor="cv_url">URL del CV</Label>
                                <Input
                                    id="cv_url"
                                    value={formData.cv_url}
                                    onChange={(e) => setFormData({ ...formData, cv_url: e.target.value })}
                                    placeholder="https://..."
                                />
                            </div>
                        </div>
                        <div className="flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                                Cancelar
                            </Button>
                            <Button type="submit">
                                {selectedCliente ? 'Actualizar' : 'Crear'}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            <DeleteDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                onConfirm={handleDelete}
                title="¿Eliminar cliente?"
                description={`¿Estás seguro de que deseas eliminar al cliente ${selectedCliente?.nombre} ${selectedCliente?.apellido_paterno}? Esta acción no se puede deshacer.`}
            />
        </div>
    );
}

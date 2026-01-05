import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { serviciosAPI } from '@/services/api';

export function Servicios() {
    const { data: servicios = [], isLoading } = useQuery({
        queryKey: ['servicios'],
        queryFn: serviciosAPI.getAll,
    });

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Servicios</h1>
                <p className="text-slate-600">Gestión de servicios de outplacement</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Lista de Servicios</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <p>Cargando...</p>
                    ) : servicios.length === 0 ? (
                        <p className="text-slate-500 italic">No hay servicios registrados</p>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>ID</TableHead>
                                    <TableHead>Número</TableHead>
                                    <TableHead>Duración</TableHead>
                                    <TableHead>Tipo</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {servicios.map((servicio) => (
                                    <TableRow key={servicio.id_servicio}>
                                        <TableCell>{servicio.id_servicio}</TableCell>
                                        <TableCell>{servicio.numero || '-'}</TableCell>
                                        <TableCell>{servicio.duracion || '-'}</TableCell>
                                        <TableCell>{servicio.id_tipo_servicio || '-'}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}

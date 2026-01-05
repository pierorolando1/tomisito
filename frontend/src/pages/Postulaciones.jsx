import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { postulacionesAPI } from '@/services/api';

export function Postulaciones() {
    const { data: postulaciones = [], isLoading } = useQuery({
        queryKey: ['postulaciones'],
        queryFn: postulacionesAPI.getAll,
    });

    const getEstadoBadge = (estadoId) => {
        const estados = {
            1: { label: 'En Proceso', variant: 'default' },
            2: { label: 'Aceptado', variant: 'success' },
            3: { label: 'Rechazado', variant: 'destructive' },
        };
        return estados[estadoId] || { label: 'Desconocido', variant: 'secondary' };
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Postulaciones</h1>
                <p className="text-slate-600">Gestión de postulaciones a ofertas laborales</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Lista de Postulaciones</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <p>Cargando...</p>
                    ) : postulaciones.length === 0 ? (
                        <p className="text-slate-500 italic">No hay postulaciones registradas</p>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>ID</TableHead>
                                    <TableHead>DNI Cliente</TableHead>
                                    <TableHead>ID Oferta</TableHead>
                                    <TableHead>Fecha Postulación</TableHead>
                                    <TableHead>Estado</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {postulaciones.map((postulacion) => (
                                    <TableRow key={postulacion.id_postuacion}>
                                        <TableCell>{postulacion.id_postuacion}</TableCell>
                                        <TableCell>{postulacion.dni_cliente}</TableCell>
                                        <TableCell>{postulacion.id_oferta}</TableCell>
                                        <TableCell>{new Date(postulacion.fecha_postuacion).toLocaleDateString('es-PE')}</TableCell>
                                        <TableCell>
                                            <Badge variant={getEstadoBadge(postulacion.id_estado_postuacion).variant}>
                                                {getEstadoBadge(postulacion.id_estado_postuacion).label}
                                            </Badge>
                                        </TableCell>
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

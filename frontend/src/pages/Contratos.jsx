import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { contratosAPI } from '@/services/api';

export function Contratos() {
    const { data: contratos = [], isLoading } = useQuery({
        queryKey: ['contratos'],
        queryFn: contratosAPI.getAll,
    });

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Contratos</h1>
                <p className="text-slate-600">Gestión de contratos</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Lista de Contratos</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <p>Cargando...</p>
                    ) : contratos.length === 0 ? (
                        <p className="text-slate-500 italic">No hay contratos registrados</p>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>ID</TableHead>
                                    <TableHead>DNI Cliente</TableHead>
                                    <TableHead>Fecha Inicio</TableHead>
                                    <TableHead>Fecha Fin</TableHead>
                                    <TableHead>Servicio</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {contratos.map((contrato) => (
                                    <TableRow key={contrato.id_contrato}>
                                        <TableCell>{contrato.id_contrato}</TableCell>
                                        <TableCell>{contrato.dni_cliente}</TableCell>
                                        <TableCell>{new Date(contrato.fecha_inicio).toLocaleDateString('es-PE')}</TableCell>
                                        <TableCell>{contrato.fecha_fin ? new Date(contrato.fecha_fin).toLocaleDateString('es-PE') : '-'}</TableCell>
                                        <TableCell>{contrato.id_servicio || '-'}</TableCell>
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

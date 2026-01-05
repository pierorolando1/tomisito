import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { catalogosAPI } from '@/services/api';

export function Catalogos() {
    const { data: tiposEmpresa = [] } = useQuery({
        queryKey: ['tipos-empresa'],
        queryFn: catalogosAPI.getTiposEmpresa,
    });

    const { data: tiposServicio = [] } = useQuery({
        queryKey: ['tipos-servicio'],
        queryFn: catalogosAPI.getTiposServicio,
    });

    const { data: sectores = [] } = useQuery({
        queryKey: ['sectores-laborales'],
        queryFn: catalogosAPI.getSectoresLaborales,
    });

    const { data: metodosPago = [] } = useQuery({
        queryKey: ['metodos-pago'],
        queryFn: catalogosAPI.getMetodosPago,
    });

    const { data: estadosPago = [] } = useQuery({
        queryKey: ['estados-pago'],
        queryFn: catalogosAPI.getEstadosPago,
    });

    const { data: estadosPostuacion = [] } = useQuery({
        queryKey: ['estados-postuacion'],
        queryFn: catalogosAPI.getEstadosPostuacion,
    });

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Catálogos</h1>
                <p className="text-slate-600">Gestión de catálogos del sistema</p>
            </div>

            <Tabs defaultValue="tipos-empresa" className="w-full">
                <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
                    <TabsTrigger value="tipos-empresa">Tipos Empresa</TabsTrigger>
                    <TabsTrigger value="tipos-servicio">Tipos Servicio</TabsTrigger>
                    <TabsTrigger value="sectores">Sectores</TabsTrigger>
                    <TabsTrigger value="metodos-pago">Métodos Pago</TabsTrigger>
                    <TabsTrigger value="estados-pago">Estados Pago</TabsTrigger>
                    <TabsTrigger value="estados-postuacion">Estados Postulación</TabsTrigger>
                </TabsList>

                <TabsContent value="tipos-empresa">
                    <Card>
                        <CardHeader>
                            <CardTitle>Tipos de Empresa</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>ID</TableHead>
                                        <TableHead>Nombre</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {tiposEmpresa.map((tipo) => (
                                        <TableRow key={tipo.id_tipo_empresa}>
                                            <TableCell>{tipo.id_tipo_empresa}</TableCell>
                                            <TableCell>{tipo.nombre}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="tipos-servicio">
                    <Card>
                        <CardHeader>
                            <CardTitle>Tipos de Servicio</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>ID</TableHead>
                                        <TableHead>Nombre</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {tiposServicio.map((tipo) => (
                                        <TableRow key={tipo.id_tipo_servicio}>
                                            <TableCell>{tipo.id_tipo_servicio}</TableCell>
                                            <TableCell>{tipo.nombre}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="sectores">
                    <Card>
                        <CardHeader>
                            <CardTitle>Sectores Laborales</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>ID</TableHead>
                                        <TableHead>Nombre</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {sectores.map((sector) => (
                                        <TableRow key={sector.id_sector_laboral}>
                                            <TableCell>{sector.id_sector_laboral}</TableCell>
                                            <TableCell>{sector.nombre}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="metodos-pago">
                    <Card>
                        <CardHeader>
                            <CardTitle>Métodos de Pago</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>ID</TableHead>
                                        <TableHead>Nombre</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {metodosPago.map((metodo) => (
                                        <TableRow key={metodo.id_metodo_pago}>
                                            <TableCell>{metodo.id_metodo_pago}</TableCell>
                                            <TableCell>{metodo.nombre}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="estados-pago">
                    <Card>
                        <CardHeader>
                            <CardTitle>Estados de Pago</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>ID</TableHead>
                                        <TableHead>Nombre</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {estadosPago.map((estado) => (
                                        <TableRow key={estado.id_estado_pago}>
                                            <TableCell>{estado.id_estado_pago}</TableCell>
                                            <TableCell>{estado.nombre}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="estados-postuacion">
                    <Card>
                        <CardHeader>
                            <CardTitle>Estados de Postulación</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>ID</TableHead>
                                        <TableHead>Nombre</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {estadosPostuacion.map((estado) => (
                                        <TableRow key={estado.id_estado_postuacion}>
                                            <TableCell>{estado.id_estado_postuacion}</TableCell>
                                            <TableCell>{estado.nombre}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}

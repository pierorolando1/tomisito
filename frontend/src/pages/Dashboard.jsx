import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Building2, BriefcaseIcon, UserCheck } from 'lucide-react';
import { clientesAPI, empresasAPI, ofertasAPI, postulacionesAPI } from '@/services/api';

export function Dashboard() {
    const { data: clientes = [] } = useQuery({
        queryKey: ['clientes'],
        queryFn: clientesAPI.getAll,
    });

    const { data: empresas = [] } = useQuery({
        queryKey: ['empresas'],
        queryFn: empresasAPI.getAll,
    });

    const { data: ofertas = [] } = useQuery({
        queryKey: ['ofertas'],
        queryFn: ofertasAPI.getAll,
    });

    const { data: postulaciones = [] } = useQuery({
        queryKey: ['postulaciones'],
        queryFn: postulacionesAPI.getAll,
    });

    const stats = [
        {
            title: 'Total Clientes',
            value: clientes.length,
            icon: Users,
            color: 'text-blue-600',
            bgColor: 'bg-blue-100',
        },
        {
            title: 'Total Empresas',
            value: empresas.length,
            icon: Building2,
            color: 'text-green-600',
            bgColor: 'bg-green-100',
        },
        {
            title: 'Ofertas Activas',
            value: ofertas.length,
            icon: BriefcaseIcon,
            color: 'text-purple-600',
            bgColor: 'bg-purple-100',
        },
        {
            title: 'Postulaciones',
            value: postulaciones.length,
            icon: UserCheck,
            color: 'text-orange-600',
            bgColor: 'bg-orange-100',
        },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
                <p className="text-slate-600">Bienvenido al sistema de gestión de RECOLOCATE SAC</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.title}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-slate-600">
                                    {stat.title}
                                </CardTitle>
                                <div className={`rounded-full p-2 ${stat.bgColor}`}>
                                    <Icon className={`h-5 w-5 ${stat.color}`} />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold">{stat.value}</div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Últimos Clientes</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            {clientes.slice(0, 5).map((cliente) => (
                                <div key={cliente.dni_cliente} className="flex items-center justify-between border-b pb-2">
                                    <div>
                                        <p className="font-medium">{cliente.nombre} {cliente.apellido_paterno}</p>
                                        <p className="text-sm text-slate-500">{cliente.correo}</p>
                                    </div>
                                    <p className="text-sm text-slate-400">DNI: {cliente.dni_cliente}</p>
                                </div>
                            ))}
                            {clientes.length === 0 && (
                                <p className="text-sm text-slate-500 italic">No hay clientes registrados</p>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Últimas Ofertas</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            {ofertas.slice(0, 5).map((oferta) => (
                                <div key={oferta.id_oferta} className="flex items-center justify-between border-b pb-2">
                                    <div>
                                        <p className="font-medium">{oferta.puesto}</p>
                                        <p className="text-sm text-slate-500">
                                            {new Date(oferta.fecha_publicacion).toLocaleDateString('es-PE')}
                                        </p>
                                    </div>
                                </div>
                            ))}
                            {ofertas.length === 0 && (
                                <p className="text-sm text-slate-500 italic">No hay ofertas publicadas</p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

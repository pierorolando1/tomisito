import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Building2,
    Briefcase,
    FileText,
    BriefcaseIcon,
    UserCheck,
    Settings
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Clientes', href: '/clientes', icon: Users },
    { name: 'Empresas', href: '/empresas', icon: Building2 },
    { name: 'Servicios', href: '/servicios', icon: Briefcase },
    { name: 'Contratos', href: '/contratos', icon: FileText },
    { name: 'Ofertas Laborales', href: '/ofertas', icon: BriefcaseIcon },
    { name: 'Postulaciones', href: '/postulaciones', icon: UserCheck },
    { name: 'Catálogos', href: '/catalogos', icon: Settings },
];

export function Sidebar() {
    const location = useLocation();

    return (
        <div className="flex h-full w-64 flex-col bg-slate-900 text-white">
            <div className="flex h-16 items-center justify-center border-b border-slate-800">
                <h1 className="text-xl font-bold">RECOLOCATE SAC</h1>
            </div>
            <nav className="flex-1 space-y-1 px-3 py-4">
                {navigation.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.href;

                    return (
                        <Link
                            key={item.name}
                            to={item.href}
                            className={cn(
                                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-slate-800 text-white'
                                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                            )}
                        >
                            <Icon className="h-5 w-5" />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>
            <div className="border-t border-slate-800 p-4">
                <p className="text-xs text-slate-400">Sistema de Outplacement</p>
                <p className="text-xs text-slate-500">v1.0.0</p>
            </div>
        </div>
    );
}

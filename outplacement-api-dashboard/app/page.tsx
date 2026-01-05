'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Users,
  Building2,
  Briefcase,
  FileText,
  Calendar,
  BriefcaseIcon,
  Send,
  CreditCard,
  BarChart3,
  TrendingUp,
  UserCheck,
  DollarSign,
  GraduationCap
} from "lucide-react"
import { useEffect, useState } from "react"
import { clientesAPI, empresasAPI, ofertasAPI, contratosAPI } from "@/lib/api"

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalClientes: 0,
    totalEmpresas: 0,
    totalOfertas: 0,
    totalContratos: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadStats() {
      try {
        const [clientes, empresas, ofertas, contratos] = await Promise.all([
          clientesAPI.list(0, 1000),
          empresasAPI.list(0, 1000),
          ofertasAPI.list(0, 1000),
          contratosAPI.list(0, 1000),
        ])

        setStats({
          totalClientes: clientes.length,
          totalEmpresas: empresas.length,
          totalOfertas: ofertas.length,
          totalContratos: contratos.length,
        })
      } catch (error) {
        console.error('Error loading stats:', error)
      } finally {
        setLoading(false)
      }
    }

    loadStats()
  }, [])

  const modules = [
    {
      title: "Clientes",
      description: "Gestionar clientes del sistema",
      icon: Users,
      href: "/clientes",
      color: "bg-blue-500",
      stat: stats.totalClientes,
    },
    {
      title: "Empresas",
      description: "Administrar empresas asociadas",
      icon: Building2,
      href: "/empresas",
      color: "bg-purple-500",
      stat: stats.totalEmpresas,
    },
    {
      title: "Servicios",
      description: "Gestionar servicios de outplacement",
      icon: Briefcase,
      href: "/servicios",
      color: "bg-green-500",
    },
    {
      title: "Contratos",
      description: "Administrar contratos de clientes",
      icon: FileText,
      href: "/contratos",
      color: "bg-orange-500",
      stat: stats.totalContratos,
    },
    {
      title: "Actividades",
      description: "Gestionar actividades y eventos",
      icon: Calendar,
      href: "/actividades",
      color: "bg-pink-500",
    },
    {
      title: "Ofertas Laborales",
      description: "Publicar y gestionar ofertas",
      icon: BriefcaseIcon,
      href: "/ofertas",
      color: "bg-cyan-500",
      stat: stats.totalOfertas,
    },
    {
      title: "Postulaciones",
      description: "Seguimiento de postulaciones",
      icon: Send,
      href: "/postulaciones",
      color: "bg-indigo-500",
    },
    {
      title: "Pagos",
      description: "Gestionar pagos y facturación",
      icon: CreditCard,
      href: "/pagos",
      color: "bg-emerald-500",
    },
    {
      title: "Inscripciones",
      description: "Inscripciones a programas (1:N)",
      icon: GraduationCap,
      href: "/inscripciones",
      color: "bg-violet-500",
    },
    {
      title: "Reportes",
      description: "Visualización con SQL JOINs",
      icon: BarChart3,
      href: "/reportes",
      color: "bg-cyan-500",
    },
    {
      title: "Catálogos",
      description: "Administrar catálogos del sistema",
      icon: BarChart3,
      href: "/catalogos",
      color: "bg-amber-500",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  RECOLOCATE SAC
                </h1>
                <p className="text-sm text-muted-foreground">Sistema de Outplacement</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold tracking-tight mb-3">
            Bienvenido al Dashboard
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Gestiona todos los aspectos de tu servicio de outplacement desde un solo lugar.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="border-border/50 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Clientes
                </CardTitle>
                <UserCheck className="w-4 h-4 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">
                {loading ? "..." : stats.totalClientes}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Clientes registrados
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Empresas Activas
                </CardTitle>
                <Building2 className="w-4 h-4 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600">
                {loading ? "..." : stats.totalEmpresas}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Empresas asociadas
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/20 dark:to-blue-950/20">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Ofertas Activas
                </CardTitle>
                <TrendingUp className="w-4 h-4 text-cyan-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-cyan-600">
                {loading ? "..." : stats.totalOfertas}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Oportunidades laborales
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Contratos
                </CardTitle>
                <DollarSign className="w-4 h-4 text-orange-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600">
                {loading ? "..." : stats.totalContratos}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Contratos activos
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Modules Grid */}
        <div>
          <h3 className="text-2xl font-bold tracking-tight mb-6">Módulos del Sistema</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module) => (
              <Link key={module.href} href={module.href}>
                <Card className="group hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/50 backdrop-blur cursor-pointer h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-12 h-12 ${module.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <module.icon className="w-6 h-6 text-white" />
                      </div>
                      {module.stat !== undefined && (
                        <div className="text-2xl font-bold text-muted-foreground/50">
                          {module.stat}
                        </div>
                      )}
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {module.title}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {module.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                      Acceder →
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

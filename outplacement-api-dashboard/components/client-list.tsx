"use client"

import useSWR from "swr"
import { fetchClients } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"

export function ClientList() {
  const { data: clients, error, isLoading } = useSWR("clients", fetchClients)

  if (isLoading)
    return (
      <div className="flex justify-center p-8">
        <Spinner />
      </div>
    )
  if (error)
    return (
      <div className="text-destructive p-8">Error loading clients. Make sure API is running on localhost:8000.</div>
    )

  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-xl font-medium">Active Clients</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-border/50 hover:bg-transparent">
              <TableHead>DNI</TableHead>
              <TableHead>Full Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clients?.map((client: any) => (
              <TableRow key={client.dni_cliente} className="border-border/40 hover:bg-muted/30 transition-colors">
                <TableCell className="font-mono text-sm">{client.dni_cliente}</TableCell>
                <TableCell className="font-medium">
                  {client.nombre} {client.apellido}
                </TableCell>
                <TableCell className="text-muted-foreground">{client.email}</TableCell>
                <TableCell>{client.telefono}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                    Active
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

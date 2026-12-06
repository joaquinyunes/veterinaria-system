import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Calendar, Dog, FileText } from "lucide-react";

export function DashboardStats({ userName, petCount, nextAppointment }: any) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
      {/* Tarjeta 1: Bienvenida */}
      <Card className="bg-teal-600 text-white shadow-lg border-none">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium opacity-90">
            Hola,
          </CardTitle>
          <Activity className="h-4 w-4 text-teal-100" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{userName}</div>
          <p className="text-xs text-teal-100 mt-1">Panel de Control</p>
        </CardContent>
      </Card>

      {/* Tarjeta 2: Mascotas */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">
            Mis Mascotas
          </CardTitle>
          <Dog className="h-4 w-4 text-teal-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{petCount}</div>
          <p className="text-xs text-gray-500">registradas activas</p>
        </CardContent>
      </Card>

      {/* Tarjeta 3: Próximo Turno */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">
            Próximo Turno
          </CardTitle>
          <Calendar className="h-4 w-4 text-teal-600" />
        </CardHeader>
        <CardContent>
          <div className="text-xl font-bold truncate">
            {nextAppointment ? nextAppointment : "Sin turnos"}
          </div>
          <p className="text-xs text-gray-500">Revisión programada</p>
        </CardContent>
      </Card>

      {/* Tarjeta 4: Documentos/Vacunas */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">
            Estado Vacunas
          </CardTitle>
          <FileText className="h-4 w-4 text-teal-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">Al día</div>
          <p className="text-xs text-gray-500">Sin vencimientos prox.</p>
        </CardContent>
      </Card>
    </div>
  );
}

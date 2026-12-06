"use client";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "moment/locale/es"; // Para que esté en español
import "react-big-calendar/lib/css/react-big-calendar.css"; // Estilos base
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "lucide-react"; // O usa span si no tienes Badge

// Configuramos el idioma
moment.locale("es");
const localizer = momentLocalizer(moment);

// Definimos cómo se ven los eventos
interface Event {
  id: string;
  title: string;
  start: Date;
  end: Date;
  resource?: any; // Datos extra del turno
}

export function AgendaCalendar({ appointments }: { appointments: any[] }) {
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  // 1. Transformamos los turnos de la DB al formato del calendario
  const events: Event[] = appointments.map((appt) => {
    // Asumimos que los turnos duran 30 mins por defecto si no tienen hora fin
    const startDate = new Date(appt.date);
    const endDate = new Date(startDate.getTime() + 30 * 60000);

    return {
      id: appt._id,
      title: `${appt.Mascota?.nombre || "Mascota"} - ${appt.reason}`, // Usamos nombre de la mascota
      start: startDate,
      end: endDate,
      resource: appt, // Guardamos todo el objeto para ver detalles
    };
  });

  // 2. Personalizamos cómo se ven los "bloques" de turno en la agenda
  const eventStyleGetter = (event: Event) => {
    const status = event.resource.status;
    let backgroundColor = "#3174ad"; // Azul por defecto

    if (status === "confirmed") backgroundColor = "#10b981"; // Verde
    if (status === "cancelled") backgroundColor = "#ef4444"; // Rojo
    if (status === "completed") backgroundColor = "#6b7280"; // Gris

    return {
      style: {
        backgroundColor,
        borderRadius: "5px",
        opacity: 0.8,
        color: "white",
        border: "0px",
        display: "block",
      },
    };
  };

  return (
    <div className="h-[600px] bg-white p-4 rounded-xl shadow-sm border">
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: "100%" }}
        messages={{
          next: "Siguiente",
          previous: "Anterior",
          today: "Hoy",
          month: "Mes",
          week: "Semana",
          day: "Día",
          agenda: "Lista",
        }}
        eventPropGetter={eventStyleGetter}
        onSelectEvent={(event) => setSelectedEvent(event)}
        defaultView="week" // Vista por defecto: Semana
      />

      {/* MODAL DE DETALLES DEL TURNO (Al hacer clic) */}
      <Dialog
        open={!!selectedEvent}
        onOpenChange={() => setSelectedEvent(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Detalles del Turno</DialogTitle>
          </DialogHeader>
          {selectedEvent && (
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-md">
                <p className="font-bold text-lg text-teal-700">
                  {selectedEvent.title}
                </p>
                <p className="text-sm text-gray-500">
                  {moment(selectedEvent.start).format("LLLL")}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="font-bold block">Estado:</span>
                  <span className="capitalize">
                    {selectedEvent.resource.status}
                  </span>
                </div>
                <div>
                  <span className="font-bold block">Motivo:</span>
                  {selectedEvent.resource.reason}
                </div>
                <div>
                  <span className="font-bold block">Dueño:</span>
                  {selectedEvent.resource.client?.name || "No especificado"}
                </div>
              </div>

              {/* Aquí podrías agregar botones para "Completar" o "Cancelar" turno */}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

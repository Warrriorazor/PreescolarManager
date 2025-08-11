import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Baby, ClipboardCheck, FileText, Send, Calendar, Users } from "lucide-react";

export default function QuickActions() {
  // Mock upcoming events - in a real app, this would come from an API
  const upcomingEvents = [
    {
      id: 1,
      title: "Reunión de Representantes",
      date: "Mañana 10:00 AM",
      color: "bg-primary",
    },
    {
      id: 2,
      title: "Festival de Primavera",
      date: "Viernes 15 Marzo",
      color: "bg-secondary",
    },
    {
      id: 3,
      title: "Evaluaciones Trimestrales",
      date: "20-24 Marzo",
      color: "bg-accent",
    },
  ];

  const quickActions = [
    {
      title: "Registrar Estudiante",
      icon: Baby,
      color: "text-primary",
      href: "/students",
    },
    {
      title: "Nueva Evaluación",
      icon: ClipboardCheck,
      color: "text-secondary",
      href: "/academics",
    },
    {
      title: "Generar Reporte",
      icon: FileText,
      color: "text-accent",
      href: "/reports",
    },
    {
      title: "Enviar Mensaje",
      icon: Send,
      color: "text-success",
      href: "/messages",
    },
  ];

  return (
    <div className="space-y-6" data-testid="quick-actions">
      {/* Quick Actions Card */}
      <Card className="bg-white shadow-sm border border-gray-100">
        <CardHeader className="border-b border-gray-100">
          <CardTitle className="text-lg font-semibold text-text">Acciones Rápidas</CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-3">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Button
                key={index}
                variant="ghost"
                className="w-full flex items-center justify-between p-4 bg-surface hover:bg-gray-100 rounded-lg transition-colors h-auto"
                onClick={() => window.location.href = action.href}
                data-testid={`button-quick-action-${index}`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-5 h-5 ${action.color}`} />
                  <span className="font-medium text-text">{action.title}</span>
                </div>
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Button>
            );
          })}
        </CardContent>
      </Card>

      {/* Upcoming Events Card */}
      <Card className="bg-white shadow-sm border border-gray-100">
        <CardHeader className="border-b border-gray-100">
          <CardTitle className="text-lg font-semibold text-text flex items-center space-x-2">
            <Calendar className="w-5 h-5" />
            <span>Próximos Eventos</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="flex items-center space-x-3" data-testid={`event-${event.id}`}>
              <div className={`w-3 h-3 ${event.color} rounded-full`}></div>
              <div>
                <p className="text-text font-medium text-sm">{event.title}</p>
                <p className="text-gray-500 text-xs">{event.date}</p>
              </div>
            </div>
          ))}
          
          {upcomingEvents.length === 0 && (
            <div className="text-center py-4">
              <Calendar className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500 text-sm">No hay eventos próximos</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

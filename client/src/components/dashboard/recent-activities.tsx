import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { UserPlus, ClipboardCheck, MessageCircle, FileText } from "lucide-react";

export default function RecentActivities() {
  // Mock recent activities - in a real app, this would come from an API
  const activities = [
    {
      id: 1,
      type: "student_registration",
      title: "Nuevo estudiante registrado",
      description: "Ana Sofía Rodríguez se inscribió en Maternal B",
      time: "Hace 2 horas",
      icon: UserPlus,
      color: "bg-primary",
    },
    {
      id: 2,
      type: "evaluation_completed",
      title: "Evaluación completada",
      description: "Maestra Carmen completó evaluaciones de motricidad",
      time: "Hace 4 horas",
      icon: ClipboardCheck,
      color: "bg-secondary",
    },
    {
      id: 3,
      type: "message_received",
      title: "Mensaje de representante",
      description: "Sra. Pérez consulta sobre actividades extracurriculares",
      time: "Hace 6 horas",
      icon: MessageCircle,
      color: "bg-accent",
    },
    {
      id: 4,
      type: "report_generated",
      title: "Reporte generado",
      description: "Boletín del primer trimestre para Preescolar I",
      time: "Hace 1 día",
      icon: FileText,
      color: "bg-success",
    },
  ];

  return (
    <Card className="bg-white shadow-sm border border-gray-100" data-testid="recent-activities">
      <CardHeader className="border-b border-gray-100">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-text">Actividades Recientes</CardTitle>
          <Button 
            variant="ghost" 
            size="sm"
            className="text-primary hover:text-purple-700 text-sm font-medium"
            data-testid="button-view-all-activities"
          >
            Ver todas
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = activity.icon;
            
            return (
              <div key={activity.id} className="flex items-start space-x-4 py-3 border-b border-gray-50 last:border-0">
                <Avatar className="w-10 h-10 flex-shrink-0">
                  <AvatarFallback className={`${activity.color} bg-opacity-20`}>
                    <Icon className={`w-5 h-5 ${activity.color.replace('bg-', 'text-')}`} />
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-text font-medium text-sm">{activity.title}</p>
                  <p className="text-gray-500 text-sm mt-1">{activity.description}</p>
                  <p className="text-gray-400 text-xs mt-2">{activity.time}</p>
                </div>
              </div>
            );
          })}
        </div>
        
        {activities.length === 0 && (
          <div className="text-center py-8">
            <ClipboardCheck className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No hay actividades recientes</h3>
            <p className="text-gray-500">Las actividades aparecerán aquí cuando ocurran.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

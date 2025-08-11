import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Baby, Presentation, Mail, ClipboardCheck, TrendingUp, CheckCircle, Clock, Calendar } from "lucide-react";

export default function StatsCards() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  const statsData = [
    {
      title: "Total Estudiantes",
      value: stats?.totalStudents || 0,
      change: "+12% vs mes anterior",
      changeType: "positive",
      icon: Baby,
      color: "bg-primary",
    },
    {
      title: "Docentes Activos", 
      value: stats?.activeTeachers || 0,
      change: "100% asistencia hoy",
      changeType: "positive",
      icon: Presentation,
      color: "bg-secondary",
    },
    {
      title: "Mensajes Pendientes",
      value: stats?.pendingMessages || 0,
      change: "Requieren respuesta",
      changeType: "warning",
      icon: Mail,
      color: "bg-accent",
    },
    {
      title: "Evaluaciones Hoy",
      value: stats?.todayEvaluations || 0,
      change: "Programadas",
      changeType: "info",
      icon: ClipboardCheck,
      color: "bg-success",
    },
  ];

  const getChangeIcon = (type: string) => {
    switch (type) {
      case "positive": return <TrendingUp className="w-4 h-4" />;
      case "warning": return <Clock className="w-4 h-4" />;
      case "info": return <Calendar className="w-4 h-4" />;
      default: return <CheckCircle className="w-4 h-4" />;
    }
  };

  const getChangeColor = (type: string) => {
    switch (type) {
      case "positive": return "text-green-600";
      case "warning": return "text-orange-600";
      case "info": return "text-blue-600";
      default: return "text-gray-600";
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-24"></div>
                  <div className="h-8 bg-gray-200 rounded w-16"></div>
                  <div className="h-4 bg-gray-200 rounded w-32"></div>
                </div>
                <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" data-testid="stats-cards">
      {statsData.map((stat, index) => {
        const Icon = stat.icon;
        
        return (
          <Card key={index} className="bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-text mt-2" data-testid={`stat-value-${index}`}>
                    {stat.value}
                  </p>
                  <p className={`text-sm mt-2 flex items-center space-x-1 ${getChangeColor(stat.changeType)}`}>
                    {getChangeIcon(stat.changeType)}
                    <span>{stat.change}</span>
                  </p>
                </div>
                <div className={`w-12 h-12 ${stat.color} bg-opacity-20 rounded-lg flex items-center justify-center`}>
                  <Icon className={`${stat.color.replace('bg-', 'text-')} text-xl`} />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

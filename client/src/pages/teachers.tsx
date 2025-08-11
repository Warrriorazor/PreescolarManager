import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import Sidebar from "@/components/layout/sidebar";
import TopBar from "@/components/layout/topbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Plus, Mail, Phone, MapPin } from "lucide-react";
import type { Teacher } from "@shared/schema";

export default function Teachers() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: teachers, isLoading: teachersLoading } = useQuery({
    queryKey: ["/api/teachers"],
    enabled: isAuthenticated,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen flex bg-gray-50" data-testid="teachers-main">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <TopBar 
          title="Gestión de Docentes"
          subtitle="Administra el personal docente y sus asignaciones"
        >
          <Button 
            className="bg-primary text-white hover:bg-purple-700"
            data-testid="button-add-teacher"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nuevo Docente
          </Button>
        </TopBar>
        <div className="p-8">
          {teachersLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(teachers as Teacher[] || []).map((teacher) => (
                <Card key={teacher.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center">
                    <Avatar className="w-20 h-20 mx-auto mb-4">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${teacher.id}`} />
                      <AvatarFallback className="bg-primary text-white text-lg">
                        {teacher.userId.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-text">
                      Docente {teacher.id.slice(0, 8)}
                    </CardTitle>
                    <Badge variant="secondary" className="bg-secondary text-white">
                      {teacher.isActive ? 'Activo' : 'Inactivo'}
                    </Badge>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {teacher.specialization && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <span className="font-medium">Especialización:</span>
                        <span>{teacher.specialization}</span>
                      </div>
                    )}
                    {teacher.phone && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span>{teacher.phone}</span>
                      </div>
                    )}
                    {teacher.address && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span className="truncate">{teacher.address}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span className="font-medium">Fecha de contratación:</span>
                      <span>{new Date(teacher.hireDate).toLocaleDateString()}</span>
                    </div>
                    <div className="pt-4 flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        data-testid={`button-edit-teacher-${teacher.id}`}
                      >
                        Editar
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        data-testid={`button-view-teacher-${teacher.id}`}
                      >
                        <Mail className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {(!teachers || teachers.length === 0) && (
                <div className="col-span-full text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Plus className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No hay docentes registrados</h3>
                  <p className="text-gray-500">Comienza agregando el primer docente al sistema.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

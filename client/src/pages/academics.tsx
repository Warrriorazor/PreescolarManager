import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import Sidebar from "@/components/layout/sidebar";
import TopBar from "@/components/layout/topbar";
import EvaluationForm from "@/components/evaluations/evaluation-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plus, BookOpen, Calendar, User } from "lucide-react";
import type { Evaluation, DevelopmentArea, EvaluationPeriod } from "@shared/schema";

export default function Academics() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const [isFormOpen, setIsFormOpen] = useState(false);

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

  const { data: evaluations, isLoading: evaluationsLoading } = useQuery({
    queryKey: ["/api/evaluations"],
    enabled: isAuthenticated,
  });

  const { data: developmentAreas } = useQuery({
    queryKey: ["/api/development-areas"],
    enabled: isAuthenticated,
  });

  const { data: evaluationPeriods } = useQuery({
    queryKey: ["/api/evaluation-periods"],
    enabled: isAuthenticated,
  });

  const getEvaluationLevelColor = (level: string) => {
    switch (level) {
      case 'excellent': return 'bg-green-100 text-green-800';
      case 'satisfactory': return 'bg-blue-100 text-blue-800';
      case 'needs_improvement': return 'bg-yellow-100 text-yellow-800';
      case 'requires_support': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEvaluationLevelText = (level: string) => {
    switch (level) {
      case 'excellent': return 'Excelente';
      case 'satisfactory': return 'Satisfactorio';
      case 'needs_improvement': return 'Necesita Mejorar';
      case 'requires_support': return 'Requiere Apoyo';
      default: return level;
    }
  };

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
    <div className="min-h-screen flex bg-gray-50" data-testid="academics-main">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <TopBar 
          title="Gestión Académica"
          subtitle="Evaluaciones cualitativas y seguimiento del desarrollo estudiantil"
        >
          <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
              <Button 
                className="bg-primary text-white hover:bg-purple-700"
                data-testid="button-add-evaluation"
              >
                <Plus className="w-4 h-4 mr-2" />
                Nueva Evaluación
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Registrar Nueva Evaluación</DialogTitle>
              </DialogHeader>
              <EvaluationForm onSuccess={() => setIsFormOpen(false)} />
            </DialogContent>
          </Dialog>
        </TopBar>
        <div className="p-8">
          <Tabs defaultValue="evaluations" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="evaluations">Evaluaciones</TabsTrigger>
              <TabsTrigger value="areas">Áreas de Desarrollo</TabsTrigger>
              <TabsTrigger value="periods">Períodos Académicos</TabsTrigger>
            </TabsList>
            
            <TabsContent value="evaluations" className="space-y-6">
              {evaluationsLoading ? (
                <div className="flex items-center justify-center h-64">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {(evaluations as Evaluation[] || []).map((evaluation) => (
                    <Card key={evaluation.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">Evaluación</CardTitle>
                          <Badge className={getEvaluationLevelColor(evaluation.level)}>
                            {getEvaluationLevelText(evaluation.level)}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <User className="w-4 h-4" />
                          <span>Estudiante: {evaluation.studentId.slice(0, 8)}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <BookOpen className="w-4 h-4" />
                          <span>Área: {evaluation.areaId.slice(0, 8)}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(evaluation.createdAt).toLocaleDateString()}</span>
                        </div>
                        {evaluation.observations && (
                          <div className="text-sm text-gray-600">
                            <p className="font-medium">Observaciones:</p>
                            <p className="text-xs bg-gray-50 p-2 rounded mt-1">
                              {evaluation.observations.slice(0, 100)}...
                            </p>
                          </div>
                        )}
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full mt-4"
                          data-testid={`button-view-evaluation-${evaluation.id}`}
                        >
                          Ver Detalles
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {(!evaluations || evaluations.length === 0) && (
                    <div className="col-span-full text-center py-12">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <BookOpen className="w-8 h-8 text-gray-400" />
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No hay evaluaciones registradas</h3>
                      <p className="text-gray-500">Comienza creando la primera evaluación.</p>
                    </div>
                  )}
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="areas" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(developmentAreas as DevelopmentArea[] || []).map((area) => (
                  <Card key={area.id}>
                    <CardHeader>
                      <CardTitle className="text-lg">{area.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {area.description && (
                        <p className="text-sm text-gray-600">{area.description}</p>
                      )}
                      <Badge variant="outline" className="mt-2">
                        {area.isActive ? 'Activa' : 'Inactiva'}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
                
                {(!developmentAreas || developmentAreas.length === 0) && (
                  <div className="col-span-full text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <BookOpen className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No hay áreas de desarrollo configuradas</h3>
                    <p className="text-gray-500">Configure las áreas de desarrollo para comenzar las evaluaciones.</p>
                  </div>
                )}
              </div>
            </TabsContent>
            
            <TabsContent value="periods" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(evaluationPeriods as EvaluationPeriod[] || []).map((period) => (
                  <Card key={period.id}>
                    <CardHeader>
                      <CardTitle className="text-lg">{period.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="text-sm text-gray-600">
                        <p><span className="font-medium">Año Académico:</span> {period.academicYear}</p>
                        <p><span className="font-medium">Inicio:</span> {new Date(period.startDate).toLocaleDateString()}</p>
                        <p><span className="font-medium">Fin:</span> {new Date(period.endDate).toLocaleDateString()}</p>
                      </div>
                      <Badge variant="outline" className="mt-2">
                        {period.isActive ? 'Activo' : 'Inactivo'}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
                
                {(!evaluationPeriods || evaluationPeriods.length === 0) && (
                  <div className="col-span-full text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Calendar className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No hay períodos académicos configurados</h3>
                    <p className="text-gray-500">Configure los períodos académicos para organizar las evaluaciones.</p>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}

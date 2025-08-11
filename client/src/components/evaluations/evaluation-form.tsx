import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertEvaluationSchema, type InsertEvaluation } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface EvaluationFormProps {
  onSuccess?: () => void;
  initialData?: Partial<InsertEvaluation>;
}

export default function EvaluationForm({ onSuccess, initialData }: EvaluationFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertEvaluation>({
    resolver: zodResolver(insertEvaluationSchema),
    defaultValues: {
      studentId: initialData?.studentId || "",
      teacherId: initialData?.teacherId || "",
      areaId: initialData?.areaId || "",
      periodId: initialData?.periodId || "",
      level: initialData?.level || "satisfactory",
      observations: initialData?.observations || "",
      recommendations: initialData?.recommendations || "",
    },
  });

  // Fetch required data
  const { data: students } = useQuery({
    queryKey: ["/api/students"],
  });

  const { data: teachers } = useQuery({
    queryKey: ["/api/teachers"],
  });

  const { data: developmentAreas } = useQuery({
    queryKey: ["/api/development-areas"],
  });

  const { data: evaluationPeriods } = useQuery({
    queryKey: ["/api/evaluation-periods"],
  });

  const createEvaluationMutation = useMutation({
    mutationFn: async (data: InsertEvaluation) => {
      await apiRequest("POST", "/api/evaluations", data);
    },
    onSuccess: () => {
      toast({
        title: "Evaluación registrada",
        description: "La evaluación ha sido registrada exitosamente.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/evaluations"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      form.reset();
      onSuccess?.();
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Error",
        description: "No se pudo registrar la evaluación. Intenta nuevamente.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertEvaluation) => {
    createEvaluationMutation.mutate(data);
  };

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

  return (
    <Card>
      <CardHeader>
        <CardTitle>Nueva Evaluación Cualitativa</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="evaluation-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="studentId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estudiante</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-student">
                          <SelectValue placeholder="Seleccionar estudiante" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {(students as any[] || []).map((student) => (
                          <SelectItem key={student.id} value={student.id}>
                            {student.firstName} {student.lastName} - {student.level}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="teacherId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Docente</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-teacher">
                          <SelectValue placeholder="Seleccionar docente" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {(teachers as any[] || []).map((teacher) => (
                          <SelectItem key={teacher.id} value={teacher.id}>
                            Docente {teacher.id.slice(0, 8)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="areaId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Área de Desarrollo</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-area">
                          <SelectValue placeholder="Seleccionar área" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {(developmentAreas as any[] || []).map((area) => (
                          <SelectItem key={area.id} value={area.id}>
                            {area.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="periodId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Período Académico</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-period">
                          <SelectValue placeholder="Seleccionar período" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {(evaluationPeriods as any[] || []).map((period) => (
                          <SelectItem key={period.id} value={period.id}>
                            {period.name} - {period.academicYear}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="level"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nivel de Evaluación</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-level">
                        <SelectValue placeholder="Seleccionar nivel" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="excellent">
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-green-100 text-green-800">Excelente</Badge>
                        </div>
                      </SelectItem>
                      <SelectItem value="satisfactory">
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-blue-100 text-blue-800">Satisfactorio</Badge>
                        </div>
                      </SelectItem>
                      <SelectItem value="needs_improvement">
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-yellow-100 text-yellow-800">Necesita Mejorar</Badge>
                        </div>
                      </SelectItem>
                      <SelectItem value="requires_support">
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-red-100 text-red-800">Requiere Apoyo</Badge>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="observations"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Observaciones</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Describe el desempeño del estudiante en esta área..." 
                      rows={4}
                      {...field} 
                      data-testid="textarea-observations"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="recommendations"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Recomendaciones (Opcional)</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Sugerencias para mejorar o mantener el progreso..." 
                      rows={3}
                      {...field} 
                      data-testid="textarea-recommendations"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end space-x-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => form.reset()}
                data-testid="button-reset"
              >
                Limpiar
              </Button>
              <Button
                type="submit"
                disabled={createEvaluationMutation.isPending}
                className="bg-primary hover:bg-purple-700 text-white"
                data-testid="button-submit"
              >
                {createEvaluationMutation.isPending ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                ) : null}
                Registrar Evaluación
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

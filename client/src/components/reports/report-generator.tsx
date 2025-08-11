import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FileText, Download, Calendar, Users, BookOpen, BarChart3 } from "lucide-react";

export default function ReportGenerator() {
  const [selectedReportType, setSelectedReportType] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  const [selectedStudent, setSelectedStudent] = useState("");

  const { data: students } = useQuery({
    queryKey: ["/api/students"],
  });

  const { data: evaluationPeriods } = useQuery({
    queryKey: ["/api/evaluation-periods"],
  });

  const reportTypes = [
    {
      id: "student_report",
      title: "Boletín Individual",
      description: "Reporte académico completo de un estudiante específico",
      icon: FileText,
      color: "bg-primary",
    },
    {
      id: "level_report",
      title: "Reporte por Nivel",
      description: "Estadísticas y progreso de todos los estudiantes de un nivel",
      icon: Users,
      color: "bg-secondary",
    },
    {
      id: "period_report",
      title: "Reporte de Período",
      description: "Resumen académico de un período específico",
      icon: Calendar,
      color: "bg-accent",
    },
    {
      id: "evaluation_report",
      title: "Reporte de Evaluaciones",
      description: "Análisis de evaluaciones por área de desarrollo",
      icon: BookOpen,
      color: "bg-success",
    },
    {
      id: "statistics_report",
      title: "Reporte Estadístico",
      description: "Estadísticas generales del preescolar",
      icon: BarChart3,
      color: "bg-warning",
    },
  ];

  const getLevelDisplayName = (level: string) => {
    switch (level) {
      case 'maternal_a': return 'Maternal A';
      case 'maternal_b': return 'Maternal B';
      case 'preschool_i': return 'Preescolar I';
      case 'preschool_ii': return 'Preescolar II';
      case 'preschool_iii': return 'Preescolar III';
      default: return level;
    }
  };

  const handleGenerateReport = () => {
    // In a real application, this would call an API to generate the PDF
    console.log("Generating report:", {
      type: selectedReportType,
      period: selectedPeriod,
      level: selectedLevel,
      student: selectedStudent,
    });
    
    // Mock PDF generation
    const reportName = reportTypes.find(rt => rt.id === selectedReportType)?.title || "Reporte";
    alert(`Generando ${reportName}... (Esta sería la descarga del PDF)`);
  };

  const canGenerateReport = () => {
    if (!selectedReportType) return false;
    
    switch (selectedReportType) {
      case "student_report":
        return selectedStudent && selectedPeriod;
      case "level_report":
        return selectedLevel && selectedPeriod;
      case "period_report":
        return selectedPeriod;
      case "evaluation_report":
        return selectedPeriod;
      case "statistics_report":
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="space-y-6" data-testid="report-generator">
      {/* Report Types */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="w-5 h-5" />
            <span>Tipos de Reportes</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reportTypes.map((reportType) => {
              const Icon = reportType.icon;
              const isSelected = selectedReportType === reportType.id;
              
              return (
                <Card
                  key={reportType.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    isSelected ? 'ring-2 ring-primary shadow-md' : ''
                  }`}
                  onClick={() => setSelectedReportType(reportType.id)}
                  data-testid={`report-type-${reportType.id}`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-3">
                      <div className={`w-10 h-10 ${reportType.color} bg-opacity-20 rounded-lg flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${reportType.color.replace('bg-', 'text-')}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-text mb-1">{reportType.title}</h3>
                        <p className="text-sm text-gray-600">{reportType.description}</p>
                        {isSelected && (
                          <Badge className="mt-2 bg-primary text-white">Seleccionado</Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Report Configuration */}
      {selectedReportType && (
        <Card>
          <CardHeader>
            <CardTitle>Configuración del Reporte</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Period Selection - Required for most reports */}
              {selectedReportType !== "statistics_report" && (
                <div>
                  <Label htmlFor="period">Período Académico</Label>
                  <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar período" />
                    </SelectTrigger>
                    <SelectContent>
                      {(evaluationPeriods as any[] || []).map((period) => (
                        <SelectItem key={period.id} value={period.id}>
                          {period.name} - {period.academicYear}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Level Selection - For level-specific reports */}
              {(selectedReportType === "level_report") && (
                <div>
                  <Label htmlFor="level">Nivel</Label>
                  <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar nivel" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="maternal_a">Maternal A</SelectItem>
                      <SelectItem value="maternal_b">Maternal B</SelectItem>
                      <SelectItem value="preschool_i">Preescolar I</SelectItem>
                      <SelectItem value="preschool_ii">Preescolar II</SelectItem>
                      <SelectItem value="preschool_iii">Preescolar III</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Student Selection - For individual reports */}
              {selectedReportType === "student_report" && (
                <div>
                  <Label htmlFor="student">Estudiante</Label>
                  <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar estudiante" />
                    </SelectTrigger>
                    <SelectContent>
                      {(students as any[] || []).map((student) => (
                        <SelectItem key={student.id} value={student.id}>
                          {student.firstName} {student.lastName} - {getLevelDisplayName(student.level)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            <Separator />

            {/* Report Preview Info */}
            <div className="bg-surface p-4 rounded-lg">
              <h4 className="font-medium text-text mb-2">Vista Previa del Reporte</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <p><span className="font-medium">Tipo:</span> {reportTypes.find(rt => rt.id === selectedReportType)?.title}</p>
                {selectedPeriod && evaluationPeriods && (
                  <p><span className="font-medium">Período:</span> {
                    (evaluationPeriods as any[]).find(p => p.id === selectedPeriod)?.name
                  }</p>
                )}
                {selectedLevel && (
                  <p><span className="font-medium">Nivel:</span> {getLevelDisplayName(selectedLevel)}</p>
                )}
                {selectedStudent && students && (
                  <p><span className="font-medium">Estudiante:</span> {
                    (() => {
                      const student = (students as any[]).find(s => s.id === selectedStudent);
                      return student ? `${student.firstName} ${student.lastName}` : '';
                    })()
                  }</p>
                )}
              </div>
            </div>

            {/* Generate Button */}
            <div className="flex justify-end">
              <Button
                onClick={handleGenerateReport}
                disabled={!canGenerateReport()}
                className="bg-primary hover:bg-purple-700 text-white"
                data-testid="button-generate-report"
              >
                <Download className="w-4 h-4 mr-2" />
                Generar Reporte PDF
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Reportes Rápidos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              data-testid="button-quick-attendance"
            >
              <Users className="w-6 h-6 text-secondary" />
              <span className="text-sm">Asistencia Hoy</span>
            </Button>
            
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              data-testid="button-quick-evaluations"
            >
              <BookOpen className="w-6 h-6 text-accent" />
              <span className="text-sm">Evaluaciones Pendientes</span>
            </Button>
            
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center space-y-2"
              data-testid="button-quick-summary"
            >
              <BarChart3 className="w-6 h-6 text-success" />
              <span className="text-sm">Resumen Mensual</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

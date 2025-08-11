import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Baby, Users } from "lucide-react";
import type { Student } from "@shared/schema";

export default function StudentOverview() {
  const { data: students, isLoading } = useQuery({
    queryKey: ["/api/students"],
  });

  // Group students by level
  const studentsByLevel = (students as Student[] || []).reduce((acc, student) => {
    const level = student.level;
    if (!acc[level]) {
      acc[level] = [];
    }
    acc[level].push(student);
    return acc;
  }, {} as Record<string, Student[]>);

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

  const getLevelIcon = (level: string) => {
    if (level.includes('maternal')) {
      return Baby;
    }
    return Users;
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'maternal_a': return 'bg-primary';
      case 'maternal_b': return 'bg-secondary';
      case 'preschool_i': return 'bg-accent';
      case 'preschool_ii': return 'bg-success';
      case 'preschool_iii': return 'bg-warning';
      default: return 'bg-gray-500';
    }
  };

  // Mock capacity data (in a real app, this would come from settings/configuration)
  const levelCapacities = {
    'maternal_a': 20,
    'maternal_b': 25,
    'preschool_i': 30,
    'preschool_ii': 30,
    'preschool_iii': 28,
  };

  if (isLoading) {
    return (
      <Card className="bg-white shadow-sm border border-gray-100">
        <CardHeader>
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-48 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-32"></div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white shadow-sm border border-gray-100" data-testid="student-overview">
      <CardHeader className="border-b border-gray-100">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-text">Estudiantes por Nivel</CardTitle>
          <Select>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Todos los niveles" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los niveles</SelectItem>
              <SelectItem value="maternal_a">Maternal A</SelectItem>
              <SelectItem value="maternal_b">Maternal B</SelectItem>
              <SelectItem value="preschool_i">Preescolar I</SelectItem>
              <SelectItem value="preschool_ii">Preescolar II</SelectItem>
              <SelectItem value="preschool_iii">Preescolar III</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">Nivel</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">Estudiantes</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">Docente</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">Capacidad</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">Estado</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(studentsByLevel).map(([level, levelStudents]) => {
                const Icon = getLevelIcon(level);
                const capacity = levelCapacities[level as keyof typeof levelCapacities] || 25;
                const occupancyPercentage = (levelStudents.length / capacity) * 100;
                
                return (
                  <tr key={level} className="border-b border-gray-50" data-testid={`level-row-${level}`}>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 ${getLevelColor(level)} bg-opacity-20 rounded-lg flex items-center justify-center`}>
                          <Icon className={`${getLevelColor(level).replace('bg-', 'text-')} text-sm`} />
                        </div>
                        <span className="font-medium text-text">{getLevelDisplayName(level)}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-text" data-testid={`student-count-${level}`}>
                      {levelStudents.length}/{capacity}
                    </td>
                    <td className="py-4 px-4 text-text">Prof. Asignado</td>
                    <td className="py-4 px-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`${getLevelColor(level)} h-2 rounded-full`}
                          style={{ width: `${Math.min(occupancyPercentage, 100)}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500 mt-1">{Math.round(occupancyPercentage)}%</span>
                    </td>
                    <td className="py-4 px-4">
                      <Badge 
                        variant="outline" 
                        className="bg-success bg-opacity-20 text-green-700 border-green-200"
                      >
                        Activo
                      </Badge>
                    </td>
                  </tr>
                );
              })}
              
              {Object.keys(studentsByLevel).length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center">
                    <div className="flex flex-col items-center">
                      <Users className="w-12 h-12 text-gray-400 mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No hay estudiantes registrados</h3>
                      <p className="text-gray-500">Los estudiantes aparecerán aquí cuando se registren.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

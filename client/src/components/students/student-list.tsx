import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Baby, Search, Edit, Eye, MapPin, Heart, Phone, Calendar } from "lucide-react";
import type { Student } from "@shared/schema";

interface StudentListProps {
  students: Student[];
}

export default function StudentList({ students }: StudentListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");

  const filteredStudents = students.filter((student) => {
    const matchesSearch = 
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLevel = levelFilter === "all" || student.level === levelFilter;
    
    return matchesSearch && matchesLevel;
  });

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

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'maternal_a': return 'bg-primary bg-opacity-20 text-purple-800';
      case 'maternal_b': return 'bg-secondary bg-opacity-20 text-blue-800';
      case 'preschool_i': return 'bg-accent bg-opacity-20 text-orange-800';
      case 'preschool_ii': return 'bg-success bg-opacity-20 text-green-800';
      case 'preschool_iii': return 'bg-warning bg-opacity-20 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const calculateAge = (birthDate: Date) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    
    return age;
  };

  return (
    <div className="space-y-6" data-testid="student-list">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Buscar por nombre..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                  data-testid="input-search"
                />
              </div>
            </div>
            <Select value={levelFilter} onValueChange={setLevelFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filtrar por nivel" />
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
        </CardContent>
      </Card>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          Mostrando {filteredStudents.length} de {students.length} estudiantes
        </p>
        <Badge variant="outline" className="bg-primary bg-opacity-10 text-primary border-primary">
          {filteredStudents.length} resultados
        </Badge>
      </div>

      {/* Student Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStudents.map((student) => (
          <Card key={student.id} className="hover:shadow-lg transition-shadow" data-testid={`student-card-${student.id}`}>
            <CardHeader className="text-center">
              <Avatar className="w-20 h-20 mx-auto mb-4">
                <AvatarFallback className="bg-primary text-white text-lg">
                  {student.firstName.charAt(0)}{student.lastName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="text-text">
                {student.firstName} {student.lastName}
              </CardTitle>
              <Badge className={getLevelColor(student.level)}>
                {getLevelDisplayName(student.level)}
                {student.section && ` - ${student.section}`}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{calculateAge(student.birthDate)} años</span>
                <span className="text-gray-400">•</span>
                <span>{student.gender}</span>
              </div>
              
              {student.address && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span className="truncate">{student.address}</span>
                </div>
              )}

              {student.allergies && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Heart className="w-4 h-4 text-red-500" />
                  <span className="truncate">Alergias: {student.allergies}</span>
                </div>
              )}

              {student.emergencyContact && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span className="truncate">Emergencia</span>
                </div>
              )}

              <div className="pt-4 flex space-x-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  data-testid={`button-edit-student-${student.id}`}
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Editar
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  data-testid={`button-view-student-${student.id}`}
                >
                  <Eye className="w-4 h-4" />
                </Button>
              </div>

              <div className="text-xs text-gray-400 text-center border-t pt-2">
                Registrado: {new Date(student.createdAt!).toLocaleDateString()}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredStudents.length === 0 && (
        <Card>
          <CardContent className="py-16 text-center">
            <Baby className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {searchTerm || levelFilter !== "all" 
                ? "No se encontraron estudiantes" 
                : "No hay estudiantes registrados"
              }
            </h3>
            <p className="text-gray-500">
              {searchTerm || levelFilter !== "all"
                ? "Intenta ajustar los filtros de búsqueda."
                : "Comienza agregando el primer estudiante al sistema."
              }
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

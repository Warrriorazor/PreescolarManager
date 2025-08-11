import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, Users, BookOpen, MessageCircle } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-orange-50">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-text mb-4">
            Sistema de Gestión Preescolar
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Una plataforma integral para la administración educativa, diseñada especialmente 
            para el entorno preescolar con herramientas modernas y fáciles de usar.
          </p>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            className="bg-primary hover:bg-purple-700 text-white px-8 py-3 text-lg rounded-xl shadow-lg transform hover:scale-105 transition-all duration-200"
            data-testid="button-login"
          >
            Iniciar Sesión
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <Card className="text-center border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-primary bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-text">Gestión de Estudiantes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Registro completo y seguimiento del desarrollo académico y social de cada estudiante.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6 text-secondary" />
              </div>
              <CardTitle className="text-text">Evaluaciones Cualitativas</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Sistema de evaluación adaptado al preescolar con observaciones detalladas y seguimiento del progreso.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-6 h-6 text-accent" />
              </div>
              <CardTitle className="text-text">Comunicación Directa</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Canal de comunicación entre docentes y representantes para un seguimiento constante.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 bg-success bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-6 h-6 text-success" />
              </div>
              <CardTitle className="text-text">Reportes Académicos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Generación automática de reportes y boletines visuales y comprensibles para los representantes.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Roles Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-text mb-8">Roles del Sistema</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { name: "Administrador", desc: "Gestión completa del sistema", color: "bg-primary" },
              { name: "Docente", desc: "Evaluaciones y seguimiento académico", color: "bg-secondary" },
              { name: "Secretaría", desc: "Gestión administrativa", color: "bg-accent" },
              { name: "Representante", desc: "Seguimiento del progreso", color: "bg-success" },
              { name: "Auditor", desc: "Supervisión y reportes", color: "bg-warning" }
            ].map((role, index) => (
              <Card key={index} className="border-0 shadow-md bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 ${role.color} bg-opacity-20 rounded-lg flex items-center justify-center mx-auto mb-4`}>
                    <Users className={`w-6 h-6 ${role.color.replace('bg-', 'text-')}`} />
                  </div>
                  <h3 className="font-semibold text-text mb-2">{role.name}</h3>
                  <p className="text-sm text-gray-600">{role.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

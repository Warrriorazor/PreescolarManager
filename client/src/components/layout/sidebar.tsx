import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  GraduationCap, 
  Home, 
  Users, 
  Presentation, 
  BookOpen, 
  BarChart3, 
  MessageCircle, 
  Settings, 
  LogOut,
  Baby
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Estudiantes", href: "/students", icon: Baby },
  { name: "Docentes", href: "/teachers", icon: Presentation },
  { name: "Representantes", href: "/representatives", icon: Users },
  { name: "Académico", href: "/academics", icon: BookOpen },
  { name: "Reportes", href: "/reports", icon: BarChart3 },
  { name: "Mensajes", href: "/messages", icon: MessageCircle },
];

export default function Sidebar() {
  const [location] = useLocation();
  const { user } = useAuth();

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  const getRoleName = (role: string) => {
    switch (role) {
      case 'administrator': return 'Administrador';
      case 'teacher': return 'Docente';
      case 'secretary': return 'Secretaría';
      case 'representative': return 'Representante';
      case 'auditor': return 'Auditor';
      default: return role;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'administrator': return 'bg-primary';
      case 'teacher': return 'bg-secondary';
      case 'secretary': return 'bg-accent';
      case 'representative': return 'bg-success';
      case 'auditor': return 'bg-warning';
      default: return 'bg-gray-500';
    }
  };

  return (
    <aside className="w-64 bg-white shadow-sm border-r border-gray-200 flex flex-col" data-testid="sidebar">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <GraduationCap className="text-white text-lg" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-text">Preescolar</h1>
            <p className="text-sm text-gray-500">Sistema de Gestión</p>
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-b border-gray-100 bg-surface">
        <div className="flex items-center space-x-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={user?.profileImageUrl} />
            <AvatarFallback className="bg-primary text-white">
              {user?.firstName?.charAt(0) || user?.email?.charAt(0) || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm text-text truncate" data-testid="user-name">
              {user?.firstName && user?.lastName 
                ? `${user.firstName} ${user.lastName}`
                : user?.email || 'Usuario'
              }
            </p>
            <Badge 
              className={`text-xs ${getRoleColor(user?.role || 'representative')} text-white`}
              data-testid="user-role"
            >
              {getRoleName(user?.role || 'representative')}
            </Badge>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;
            
            return (
              <li key={item.name}>
                <Link href={item.href}>
                  <a 
                    className={cn(
                      "flex items-center space-x-3 p-3 rounded-lg transition-colors",
                      isActive 
                        ? "bg-primary text-white" 
                        : "text-gray-600 hover:bg-gray-100"
                    )}
                    data-testid={`nav-${item.href === '/' ? 'dashboard' : item.href.slice(1)}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </a>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Settings and Logout */}
      <div className="p-4 border-t border-gray-100 space-y-2">
        <Button 
          variant="ghost" 
          className="w-full justify-start text-gray-600 hover:bg-gray-100"
          data-testid="button-settings"
        >
          <Settings className="w-5 h-5 mr-3" />
          Configuración
        </Button>
        <Button 
          variant="ghost" 
          className="w-full justify-start text-gray-600 hover:bg-gray-100"
          onClick={handleLogout}
          data-testid="button-logout"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Cerrar Sesión
        </Button>
      </div>
    </aside>
  );
}

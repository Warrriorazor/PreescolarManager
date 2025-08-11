import { ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell } from "lucide-react";

interface TopBarProps {
  title: string;
  subtitle: string;
  children?: ReactNode;
}

export default function TopBar({ title, subtitle, children }: TopBarProps) {
  const { data: unreadCount } = useQuery({
    queryKey: ["/api/messages/unread-count"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  return (
    <header className="bg-white border-b border-gray-200 px-8 py-4" data-testid="topbar">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-text" data-testid="topbar-title">{title}</h2>
          <p className="text-gray-500" data-testid="topbar-subtitle">{subtitle}</p>
        </div>
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <Button 
            variant="ghost" 
            size="sm"
            className="relative p-2 text-gray-600 hover:text-primary transition-colors"
            data-testid="button-notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount && unreadCount.count > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs"
                data-testid="notification-count"
              >
                {unreadCount.count > 99 ? '99+' : unreadCount.count}
              </Badge>
            )}
          </Button>
          
          {/* Action buttons */}
          {children}
        </div>
      </div>
    </header>
  );
}

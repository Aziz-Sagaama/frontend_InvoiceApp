
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Building, 
  CreditCard,
  Settings,
  BarChart3,
  Shield
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarFooter
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const AdminSidebar = () => {
  const location = useLocation();

  const adminMenuItems = [
    {
      title: 'Dashboard',
      url: '/admin/dashboard',
      icon: LayoutDashboard,
      description: 'Vue d\'ensemble'
    },
    {
      title: 'Utilisateurs',
      url: '/admin/users',
      icon: Users,
      description: 'Gestion des comptes'
    },
    {
      title: 'Devis & Factures',
      url: '/admin/documents',
      icon: FileText,
      description: 'Tous les documents'
    },
    {
      title: 'Entreprises',
      url: '/admin/companies',
      icon: Building,
      description: 'Gestion des entreprises'
    },
    {
      title: 'Paiements',
      url: '/admin/payments',
      icon: CreditCard,
      description: 'Transactions'
    },
    {
      title: 'Statistiques',
      url: '/admin/analytics',
      icon: BarChart3,
      description: 'Rapports détaillés'
    }
  ];

  const isActive = (url: string) => location.pathname === url;

  return (
    <Sidebar className="border-r border-gray-200">
      <SidebarHeader className="border-b border-gray-200 p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-full flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-lg">
              I<span className="text-red-600">N</span>VOCE
            </h2>
            <p className="text-xs text-gray-500">Administration</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu Principal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {adminMenuItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <Link to={item.url} className="flex items-center gap-3 p-3 rounded-lg transition-colors hover:bg-gray-100">
                      <item.icon className="w-5 h-5" />
                      <div className="flex-1">
                        <div className="font-medium">{item.title}</div>
                        <div className="text-xs text-gray-500">{item.description}</div>
                      </div>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Configuration</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive('/admin/settings')}>
                  <Link to="/admin/settings" className="flex items-center gap-3 p-3 rounded-lg transition-colors hover:bg-gray-100">
                    <Settings className="w-5 h-5" />
                    <div className="flex-1">
                      <div className="font-medium">Paramètres</div>
                      <div className="text-xs text-gray-500">Configuration système</div>
                    </div>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-gray-200 p-4">
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarImage src="/placeholder.svg" alt="Admin" />
            <AvatarFallback className="bg-purple-600 text-white">AS</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="font-medium text-sm">Admin Système</div>
            <div className="text-xs text-gray-500">admin@invoce.com</div>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AdminSidebar;

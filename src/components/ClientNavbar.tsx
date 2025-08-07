import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { FileText, Receipt, Home, LogOut, User, Bell } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import axios from 'axios';

const ClientNavbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const [clientInfo, setClientInfo] = useState<{
    name: string;
    email: string;
    logo: string | null;
  } | null>(null);

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  useEffect(() => {
    if (user?.id) {
      axios
        .get(`http://localhost:3000/clients/by-user/${user.id}`)
        .then((res) => {
          const client = res.data;
          setClientInfo({
            name: client.name,
            email: client.email,
            logo: client.logo || null,
          });
        })
        .catch((err) => console.error('Erreur chargement infos client :', err));
    }
  }, [user]);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {/* Logo */}
            <Link to="/client/dashboard" className="flex items-center">
              <span className="text-2xl font-bold">
                I<span className="text-red-600">N</span>VOCE
              </span>
              <span className="ml-2 text-sm text-gray-500">Client</span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:ml-8 md:flex md:space-x-8">
              <Link
                to="/client/dashboard"
                className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${
                  isActive('/client/dashboard')
                    ? 'text-red-600 border-b-2 border-red-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Home className="h-4 w-4 mr-2" />
                Accueil
              </Link>
              <Link
                to="/client/quotes"
                className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${
                  isActive('/client/quotes')
                    ? 'text-red-600 border-b-2 border-red-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <FileText className="h-4 w-4 mr-2" />
                Mes devis
              </Link>
              <Link
                to="/client/invoices"
                className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${
                  isActive('/client/invoices')
                    ? 'text-red-600 border-b-2 border-red-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Receipt className="h-4 w-4 mr-2" />
                Mes factures
              </Link>
              <Link
                to="/client/prestataire"
                className={`inline-flex items-center px-1 pt-1 text-sm font-medium ${
                  isActive('/client/prestataire')
                    ? 'text-red-600 border-b-2 border-red-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <User className="h-4 w-4 mr-2" />
                Freelancers disponibles
              </Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <Button variant="outline" size="sm">
              <Bell className="h-4 w-4" />
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={
                        clientInfo?.logo
                          ? `http://localhost:3000/uploads/${clientInfo.logo}`
                          : user?.avatar?.startsWith('http')
                          ? user.avatar
                          : `http://localhost:3000${user?.avatar || ''}`
                      }
                      alt={clientInfo?.name || user?.name}
                    />
                    <AvatarFallback>
                      {(clientInfo?.name || user?.name || '')
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium">
                      {clientInfo?.name || user?.name}
                    </p>
                    <p className="w-[200px] truncate text-sm text-muted-foreground">
                      {clientInfo?.email || user?.email}
                    </p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/client/profile" className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    Mon profil
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Se déconnecter
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default ClientNavbar;

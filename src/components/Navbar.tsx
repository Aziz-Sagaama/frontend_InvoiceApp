import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  LayoutDashboard,
  FileText,
  Building,
  User,
  LogOut,
  Bell,
  Heart
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext'; // Assure-toi que ce chemin est correct
import axios from 'axios';

const Navbar = () => {
  const [showRequests, setShowRequests] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth(); // On récupère la fonction logout
  const[formData,setFormData]=useState({
    full_name:"",
    profile_picture:"",
  });
const handleRespond = async (requestId: number, status: "accepted" | "refused") => {
  try {
    await axios.put(`http://localhost:3000/contact-requests/${requestId}`, { status });

    // Retirer la demande localement
    setContactRequests((prev) => {
      const updated = prev.filter((r) => r.id !== requestId);
      
      // Fermer automatiquement la fenêtre si plus de demandes
      if (updated.length === 0) {
        setShowRequests(false);
      }

      return updated;
    });
  } catch (err) {
    console.error("Erreur réponse demande:", err);
  }
};

 
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  useEffect(() => {
    if (user?.id) {
      axios
        .get(`http://localhost:3000/users/${user.id}`)
        .then((res) => {
          setFormData((prev) => ({
            ...prev,
            full_name: res.data.full_name || "",
            profile_picture: res.data.profile_picture || "",
          }));
          if (res.data.profile_picture) {
            setPreviewUrl(res.data.profile_picture);
          }
        })
        .catch((err) => console.error("Erreur chargement profil:", err));
    }
  }, [user]);
  const [contactRequests, setContactRequests] = useState<any[]>([]);

useEffect(() => {
  if (user?.id) {
    axios
      .get(`http://localhost:3000/freelancers/${user.id}/contact-requests`)
      .then((res) => {
        const pendingOnly = res.data.filter((req: any) => req.status === "pending");
        setContactRequests(pendingOnly);
      })
      .catch((err) => console.error("Erreur chargement demandes:", err));
  }
}, [user]);

 

  const navItems = [
    { path: '/dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { path: '/quotes', label: 'Devis', icon: FileText },
    { path: '/invoices', label: 'invoice', icon: FileText },
    { path: '/companies', label: 'Entreprises', icon: Building },
    { path: '/profile', label: 'Profil', icon: User },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout(); // Déconnecter l'utilisateur
    navigate('/'); // Rediriger vers la page d'accueil ou de login
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
         
          <Link to="/dashboard" className="flex items-center">
            <h1 className="text-2xl font-bold">
              I<span className="text-red-600">N</span>VOCE
            </h1>
          </Link>

         
          <div className="hidden md:flex space-x-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? 'bg-red-100 text-red-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
 <Button
  variant="ghost"
  size="sm"
  onClick={() => setShowRequests((prev) => !prev)}
>
  <Heart className="h-4 w-4" />
  { contactRequests.length > 0 && (
    <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
      {contactRequests.length}
    </span>
  )}
</Button>
      {showRequests && contactRequests.length > 0 && (
        <div className="absolute right-0 mt-2 w-64 bg-white shadow-lg border rounded-md z-50 p-2 space-y-2">
          {contactRequests.map((req) => (
            <div key={req.id} className="text-sm flex justify-between items-center">
              <div>
                <p className="font-medium">{req.full_name}</p>
                <p className="text-xs text-gray-500">{req.email}</p>
              </div>
              <div className="space-x-1">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleRespond(req.id, "accepted")}
                >
                  ✅
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleRespond(req.id, "refused")}
                >
                  ❌
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>

           <div className="flex items-center space-x-3">
  <span className="text-sm font-medium hidden md:block">
    {formData.full_name}
  </span>
  <Avatar className="h-8 w-8">
    <AvatarImage
      src={
        formData.profile_picture
          ? `http://localhost:3000${formData.profile_picture}`
          : undefined
      }
      alt="Photo de profil"
    />
    <AvatarFallback>
      {formData.full_name
        ?.split(' ')
        .map((word) => word[0])
        .join('')
        .toUpperCase()}
    </AvatarFallback>
  </Avatar>
</div>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;

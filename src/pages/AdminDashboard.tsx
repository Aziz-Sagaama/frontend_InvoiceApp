
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, FileText, Building, CreditCard, TrendingUp, AlertCircle } from 'lucide-react';

const AdminDashboard = () => {
  const stats = [
    {
      title: 'Utilisateurs Actifs',
      value: '142',
      description: '+12% ce mois',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Documents Créés',
      value: '1,284',
      description: '+5% cette semaine',
      icon: FileText,
      color: 'bg-green-500'
    },
    {
      title: 'Entreprises',
      value: '89',
      description: '+3 nouvelles',
      icon: Building,
      color: 'bg-orange-500'
    },
    {
      title: 'CA Total',
      value: '€45,290',
      description: '+18% ce mois',
      icon: CreditCard,
      color: 'bg-purple-500'
    }
  ];

  const recentActivity = [
    {
      type: 'user',
      message: 'Nouvel utilisateur inscrit: Marie Dupont',
      time: 'Il y a 5 min',
      status: 'success'
    },
    {
      type: 'payment',
      message: 'Paiement reçu: €2,450 - TechCorp Solutions',
      time: 'Il y a 12 min',
      status: 'success'
    },
    {
      type: 'error',
      message: 'Erreur de paiement: Carte expirée',
      time: 'Il y a 23 min',
      status: 'error'
    },
    {
      type: 'document',
      message: 'Nouveau devis créé par Sarah Dubois',
      time: 'Il y a 1h',
      status: 'info'
    }
  ];

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Admin</h1>
          <p className="text-gray-500">Vue d'ensemble de la plateforme Invoce</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          Système opérationnel
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <div className={`w-8 h-8 ${stat.color} rounded-full flex items-center justify-center`}>
                <stat.icon className="w-4 h-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-gray-600 mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Activité Récente
            </CardTitle>
            <CardDescription>
              Dernières actions sur la plateforme
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.status === 'success' ? 'bg-green-500' :
                    activity.status === 'error' ? 'bg-red-500' : 'bg-blue-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.message}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Alertes Système
            </CardTitle>
            <CardDescription>
              Notifications importantes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-yellow-600" />
                <div>
                  <p className="text-sm font-medium">Maintenance programmée</p>
                  <p className="text-xs text-gray-600">Dimanche 2h-4h (GMT+1)</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium">Nouvelle fonctionnalité</p>
                  <p className="text-xs text-gray-600">Exports PDF améliorés disponibles</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-sm font-medium">Sauvegarde réussie</p>
                  <p className="text-xs text-gray-600">Dernière sauvegarde: il y a 2h</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;

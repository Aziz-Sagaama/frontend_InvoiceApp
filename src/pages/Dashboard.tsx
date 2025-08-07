
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart, FileText, Users, Euro, Plus, TrendingUp, CheckCircle, Clock, AlertCircle } from 'lucide-react';

import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import axios from 'axios';

const Dashboard = () => {
  const [quotesCount, setQuotesCount] = useState({ sent: 0, approved: 0, growth: 0 });
 const [revenue, setRevenue] = useState({ billed: 0, pending: 0, pendingInvoices: 0, growth: 0 });
 const [recentActivity, setRecentActivity] = useState([]); // ✅ init vide

  const { user } = useAuth();
 const [stats, setStats] = useState(null);

 useEffect(() => {
  axios.get(`http://localhost:3000/dashboard/freelancer/${user?.id}`)
    .then(res => {
      const data = res.data;
      setQuotesCount(data.quotesCount);
      setRevenue(data.revenue);
      setRecentActivity(data.recentActivity || []); // ✅ éviter undefined
    })
    .catch(err => console.error('❌ Erreur dashboard', err));
}, [user]);

  const getActivityIcon = (type: string, status: string) => {
    if (type === 'payment') return <CheckCircle className="h-4 w-4 text-green-600" />;
    if (status === 'approved') return <TrendingUp className="h-4 w-4 text-green-600" />;
    if (status === 'pending') return <Clock className="h-4 w-4 text-orange-600" />;
    return <FileText className="h-4 w-4 text-blue-600" />;
  };

  const getActivityBgColor = (type: string, status: string) => {
    if (type === 'payment' || status === 'approved') return 'bg-green-50';
    if (status === 'pending') return 'bg-orange-50';
    return 'bg-blue-50';
  };

  const getAmountColor = (type: string, status: string) => {
    if (type === 'payment') return 'text-green-600';
    if (status === 'approved') return 'text-blue-600';
    return 'text-orange-600';
  };
  

  

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
            <p className="text-gray-600">Gérez vos devis et factures</p>
          </div>
          <div className="flex gap-3">
            <Button asChild className="bg-red-600 hover:bg-red-700">
              <Link to="/quotes/new">
                <Plus className="h-4 w-4 mr-2" />
                Nouveau devis
              </Link>
            </Button>
            <Button variant="outline">
              <Link to="/invoices/new">
              <FileText className="h-4 w-4 mr-2" />
              Nouvelle facture
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Devis envoyés</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{quotesCount.sent}</div>
              <p className="text-xs text-muted-foreground">+{quotesCount.growth}% ce mois</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Devis approuvés</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{quotesCount.approved}</div>
              <p className="text-xs text-green-600">+8% ce mois</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Facturé</CardTitle>
              <Euro className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{revenue.billed.toLocaleString()}€</div>
              <p className="text-xs text-muted-foreground">+{revenue.growth}% ce mois</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">En attente</CardTitle>
              <AlertCircle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{revenue.pending.toLocaleString()}€</div>
              <p className="text-xs text-orange-600">{revenue.pendingInvoices} factures</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart className="h-5 w-5" />
                Activité récente
              </CardTitle>
              <CardDescription>Vos dernières transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className={`flex items-center justify-between p-3 rounded-lg ${getActivityBgColor(activity.type, activity.status)}`}
                  >
                    <div className="flex items-center gap-3">
                      {getActivityIcon(activity.type, activity.status)}
                      <div>
                        <p className="font-medium">{activity.title}</p>
                        <p className="text-sm text-gray-600">Client: {activity.client}</p>
                        <p className="text-xs text-gray-500">{new Date(activity.date).toLocaleDateString('fr-FR')}</p>
                      </div>
                    </div>
                    <span className={`font-semibold ${getAmountColor(activity.type, activity.status)}`}>
                      {activity.type === 'payment' ? '+' : ''}{activity.amount.toLocaleString()}€
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actions rapides</CardTitle>
              <CardDescription>Raccourcis vers les fonctionnalités principales</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Button asChild variant="outline" className="h-20 flex flex-col gap-2">
                  <Link to="/quotes/new">
                    <FileText className="h-6 w-6" />
                    <span>Créer un devis</span>
                  </Link>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <Link to ='/invoices/new'>
                  <Euro className="h-6 w-6" />
                  <span>Nouvelle facture</span>
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-20 flex flex-col gap-2">
                  <Link to="/companies">
                    <Users className="h-6 w-6" />
                    <span>Gérer clients</span>
                  </Link>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col gap-2">
                  <BarChart className="h-6 w-6" />
                  <span>Voir rapports</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

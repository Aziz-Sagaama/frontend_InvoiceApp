import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Receipt, Eye, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '@/contexts/AuthContext';

const ClientDashboard = () => {
 const { user: currentUser } = useAuth();


   const { user } = useAuth(); // récupération de l'utilisateur connecté
   const [clientId, setClientId] = useState<number | null>(null);
   const [stats, setStats] = useState<null | any>(null);

useEffect(() => {
  if (!user?.id) return;

  // Étape 1 : récupérer le vrai clientId à partir du user.id
  axios.get(`http://localhost:3000/clients/by-user/${user.id}`)
    .then((res) => {
      const fetchedClientId = res.data.id;
      setClientId(fetchedClientId); // stocke dans le state
      return axios.get(`http://localhost:3000/dashboard/client/${fetchedClientId}`);
    })
    .then((res) => setStats(res.data))
    .catch((err) => console.error("❌ Erreur chargement dashboard client :", err));
}, [user]);

  if (!stats) {
    return <div className="p-6">Chargement...</div>;
  }

  const { pendingQuotes, approvedQuotes, unpaidInvoices, totalUnpaid, recentQuotes, recentInvoices } = stats;

  const getQuoteStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'sent': return 'bg-orange-100 text-orange-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getInvoiceStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'unpaid': return 'bg-blue-100 text-blue-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string, type: 'quote' | 'invoice') => {
    if (type === 'quote') {
      switch (status.toLowerCase()) {
        case 'approved': return <CheckCircle className="h-4 w-4 text-green-600" />;
        case 'sent': return <Clock className="h-4 w-4 text-orange-600" />;
        case 'rejected': return <AlertCircle className="h-4 w-4 text-red-600" />;
        default: return <FileText className="h-4 w-4 text-gray-600" />;
      }
    } else {
      switch (status.toLowerCase()) {
        case 'paid': return <CheckCircle className="h-4 w-4 text-green-600" />;
        case 'overdue': return <AlertCircle className="h-4 w-4 text-red-600" />;
        default: return <Receipt className="h-4 w-4 text-blue-600" />;
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Bonjour, {currentUser?.name}</h1>
          <p className="text-gray-600">Bienvenue dans votre espace client</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Devis en attente</CardTitle>
              <Clock className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingQuotes}</div>
              <p className="text-xs text-orange-600">À examiner</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Devis approuvés</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{approvedQuotes}</div>
              <p className="text-xs text-green-600">Validés</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Factures impayées</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{unpaidInvoices}</div>
              <p className="text-xs text-red-600">À payer</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Montant dû</CardTitle>
              <Receipt className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{parseFloat(totalUnpaid).toLocaleString()}€</div>
              <p className="text-xs text-blue-600">À régler</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Devis récents
              </CardTitle>
              <CardDescription>Vos derniers devis reçus</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentQuotes.map((quote: any) => (
                  <div key={quote.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(quote.status, 'quote')}
                      <div>
                        <p className="font-medium">#{quote.id}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(quote.created_at).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    </div>
                    <div className="text-right flex items-center gap-3">
                      <Badge className={getQuoteStatusColor(quote.status)} variant="secondary">
                        {quote.status}
                      </Badge>
                      <Button asChild variant="outline" size="sm">
                        <Link to={`/client/quotes/${quote.id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Receipt className="h-5 w-5" />
                Factures récentes
              </CardTitle>
              <CardDescription>Vos dernières factures</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentInvoices.map((invoice: any) => (
                  <div key={invoice.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(invoice.status, 'invoice')}
                      <div>
                        <p className="font-medium">#{invoice.id}</p>
                        <p className="text-sm text-gray-600">
                          Échéance: {new Date(invoice.due_date).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    </div>
                    <div className="text-right flex items-center gap-3">
                      <Badge className={getInvoiceStatusColor(invoice.status)} variant="secondary">
                        {invoice.status}
                      </Badge>
                      <Button asChild variant="outline" size="sm">
                        <Link to={`/client/invoices/${invoice.id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;

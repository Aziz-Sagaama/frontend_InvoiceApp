import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Receipt, Eye, Download, Plus, Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '@/contexts/AuthContext';

const Invoices = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [invoices, setInvoices] = useState([]);
  const { user } = useAuth();
  const handleDownloadPDF = async (invoiceId: number) => {
  try {
    const response = await axios.get(`http://localhost:3000/invoices/${invoiceId}/pdf`, {
      responseType: 'blob', // important pour gérer le fichier
    });

    const blob = new Blob([response.data], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `facture_${invoiceId}.pdf`;
    a.click();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("❌ Erreur téléchargement PDF :", error);
  }
};

  useEffect(() => {
    if (!user?.id) return;
    
    axios.get(`http://localhost:3000/invoices/freelancer/${user?.id}/details`)
      .then((res) => setInvoices(res.data))
      .catch((err) => console.error("❌ Erreur chargement factures :", err));
  }, [user]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'sent': return 'bg-blue-100 text-blue-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'unpaid': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status.toLowerCase()) {
      case 'paid': return 'Payée';
      case 'sent': return 'Envoyée';
      case 'overdue': return 'En retard';
      case 'unpaid': return 'Non payée';
      default: return status;
    }
  };
  const handleMarkAsPaid = async (invoiceId: number) => {
  try {
    await axios.patch(`http://localhost:3000/invoices/${invoiceId}/status`, {
      status: 'Paid',
    });

    // Recharger les factures après mise à jour
    const res = await axios.get(`http://localhost:3000/invoices/freelancer/${user?.id}/details`);
    setInvoices(res.data);
  } catch (err) {
    console.error("❌ Erreur mise à jour statut :", err);
  }
};

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch =
      invoice.id.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.client_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === 'all' || invoice.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mes Factures</h1>
            <p className="text-gray-600">Gérez toutes vos factures</p>
          </div>
          <Button className="bg-red-600 hover:bg-red-700">
            <Plus className="h-4 w-4 mr-2" />
            <Link to="/invoices/new">Nouvelle facture</Link>
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Rechercher par numéro ou client..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filtrer par statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="sent">Envoyées</SelectItem>
                  <SelectItem value="paid">Payées</SelectItem>
                  <SelectItem value="unpaid">Non payées</SelectItem>
                  <SelectItem value="overdue">En retard</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Invoices List */}
        <div className="space-y-4">
          {filteredInvoices.map((invoice) => (
            <Card key={invoice.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-3">
                    <div className="flex items-center gap-3">
                      <Receipt className="h-8 w-8 text-red-600" />
                      <div>
                        <h3 className="font-semibold">Facture #{invoice.id}</h3>
                        <p className="text-sm text-gray-600">{new Date(invoice.created_at).toLocaleDateString('fr-FR')}</p>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-3">
                    <p className="font-medium">{invoice.client_name}</p>
                    <p className="text-sm text-gray-600">{invoice.client_email}</p>
                  </div>

                  <div className="md:col-span-2">
                    <p className="font-semibold text-lg">{Number(invoice.total).toLocaleString()}€</p>
                    <p className="text-sm text-gray-600">
                      Échéance: {new Date(invoice.due_date).toLocaleDateString('fr-FR')}
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <div className="flex flex-col gap-1">
                  <Badge className={getStatusColor(invoice.status)}>
                    {getStatusText(invoice.status)}
                  </Badge>

                  {/* 🔁 Affiche bouton de paiement seulement si facture est "Non payée" */}
                  {invoice.status.toLowerCase() === 'unpaid' && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-1 text-xs"
                      onClick={() => handleMarkAsPaid(invoice.id)}
                    >
                      Marquer comme payée
                    </Button>
                  )}

                  {invoice.paid_at && (
                    <p className="text-xs text-green-600 mt-1">
                      Payée le {new Date(invoice.paid_at).toLocaleDateString('fr-FR')}
                    </p>
                  )}
                </div>

                    {invoice.paid_at && (
                      <p className="text-xs text-green-600 mt-1">
                        Payée le {new Date(invoice.paid_at).toLocaleDateString('fr-FR')}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDownloadPDF(invoice.id)}
                        >
                          <Download className="h-4 w-4 mr-1" />
                          PDF
                        </Button>
                      </div>
                    </div>

                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredInvoices.length === 0 && (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <Receipt className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune facture trouvée</h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm || statusFilter !== 'all'
                    ? 'Essayez de modifier vos filtres de recherche.'
                    : 'Vos factures générées apparaîtront ici.'}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Invoices;


import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileText, Eye, Download, Send, Plus, Search, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockQuotes } from '@/data/mockData';
import axios from 'axios';
import { useAuth } from '@/contexts/AuthContext';

const QuotesClient = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [quotes, setQuotes] = useState([]);
  const { user } = useAuth();

    useEffect(() => {
  if (!user?.id) return;

  axios.get(`http://localhost:3000/quotations/client/${user.id}`)
    .then(res => setQuotes(res.data))
    .catch(err => console.error("Erreur lors du chargement des devis client :", err));
}, [user]);

const handleApprove = async (id: number) => {
  try {
    await axios.patch(`http://localhost:3000/quotations/${id}/status`, {
      status: 'Approved',
    });
    setQuotes(prev =>
      prev.map(q => (q.id === id ? { ...q, status: 'Approved' } : q))
    );
    alert('✅ Devis approuvé !');
  } catch (err) {
    console.error("Erreur lors de l'approbation :", err);
    alert('❌ Impossible d’approuver le devis.');
  }
};

const handleReject = async (id: number) => {
  try {
    await axios.patch(`http://localhost:3000/quotations/${id}/status`, {
      status: 'Rejected',
    });
    setQuotes(prev =>
      prev.map(q => (q.id === id ? { ...q, status: 'Rejected' } : q))
    );
    alert('❌ Devis rejeté.');
  } catch (err) {
    console.error("Erreur lors du rejet :", err);
    alert('❌ Impossible de rejeter le devis.');
  }
};


  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'sent': return 'bg-blue-100 text-blue-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved': return 'Approuvé';
      case 'sent': return 'Envoyé';
      case 'draft': return 'Brouillon';
      default: return status;
    }
  };

 const filteredQuotes = quotes.filter(quote => {
  const matchesSearch = quote.id.toString().includes(searchTerm) ||
    quote.company_name?.toLowerCase().includes(searchTerm.toLowerCase());
  const matchesStatus = statusFilter === 'all' || quote.status.toLowerCase() === statusFilter;
  return matchesSearch && matchesStatus;
});


  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mes Devis</h1>
            <p className="text-gray-600">Gérez tous vos devis</p>
          </div>
         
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
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="draft">Brouillons</SelectItem>
                  <SelectItem value="sent">Envoyés</SelectItem>
                  <SelectItem value="approved">Approuvés</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Quotes List */}
        <div className="space-y-4">
          {filteredQuotes.map((quote) => (
            <Card key={quote.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-3">
                    <div className="flex items-center gap-3">
                      <FileText className="h-8 w-8 text-red-600" />
                      <div>
                        <h3 className="font-semibold">{quote.id}</h3>
                        <p className="text-sm text-gray-600">
                        {new Date(quote.created_at).toLocaleDateString('fr-FR')}
                        </p>

                      </div>
                    </div>
                  </div>
                  
                  <div className="md:col-span-3">
                   <p className="font-medium">{quote.freelancer_name}</p>
                    <p className="text-sm text-gray-600">{quote.company_name}</p>


                  </div>
                  
                  <div className="md:col-span-2">
                    <p className="font-semibold text-lg">
                    {quote.total ? quote.total.toLocaleString() + "€" : "0.00€"}
                    </p>

                    <p className="text-sm text-gray-600">TTC</p>
                  </div>
                  
                  <div className="md:col-span-2">
                    <Badge className={getStatusColor(quote.status)}>
                      {getStatusText(quote.status)}
                    </Badge>
                  </div>
                  
                  <div className="md:col-span-2">
                    <div className="flex gap-2">
                      <Button asChild variant="outline" size="sm">
                        <Link to={`/client/quotes/${quote.id}`}>
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                         <Button
                             variant="outline"
                                    size="sm"
                             onClick={() => window.open(`http://localhost:3000/quotations/${quote.id}/pdf`, '_blank')}
                                >
                            <Download className="h-4 w-4" />
                          </Button>
                      {quote.status === 'draft' && (
                        <Button variant="outline" size="sm" className="text-blue-600">
                          <Send className="h-4 w-4" />
                        </Button>
                      )}
                      {quote.status === 'Sent' && (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-green-600"
                            onClick={() => handleApprove(quote.id)}
                          >
                            Approuver
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-red-600"
                            onClick={() => handleReject(quote.id)}
                          >
                            Rejeter
                          </Button>
                        </>
                      )}

                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredQuotes.length === 0 && (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun devis trouvé</h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm || statusFilter !== 'all' 
                    ? 'Essayez de modifier vos filtres de recherche.' 
                    : 'Commencez par créer votre premier devis.'}
                </p>
                {!searchTerm && statusFilter === 'all' && (
                  <Button asChild className="bg-red-600 hover:bg-red-700">
                    <Link to="/quotes/new">
                      <Plus className="h-4 w-4 mr-2" />
                      Créer mon premier devis
                    </Link>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default QuotesClient;

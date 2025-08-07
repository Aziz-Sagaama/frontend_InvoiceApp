import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { FileText, Download, Send, Receipt, ArrowLeft } from 'lucide-react';

const ClientQuoteView = () => {
   const { id } = useParams();
  const [quote, setQuote] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    axios.get(`http://localhost:3000/quotations/details/${id}`)
      .then(res => setQuote(res.data))
      .catch(err => console.error("Erreur chargement devis :", err))
      .finally(() => setLoading(false));
  }, [id]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'sent': return 'bg-blue-100 text-blue-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status.toLowerCase()) {
      case 'approved': return 'Approuvé';
      case 'sent': return 'Envoyé';
      case 'draft': return 'Brouillon';
      default: return status;
    }
  };

  if (loading) return <p className="p-6">Chargement...</p>;

  if (!quote) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Devis non trouvé</h1>
          <Button asChild>
            <Link to="/quotes">Retour aux devis</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button asChild variant="outline" size="sm">
            <Link to="/quotes">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour
            </Link>
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">Devis #{quote.id}</h1>
            <p className="text-gray-600">
              Créé le {new Date(quote.created_at).toLocaleDateString('fr-FR')}
            </p>
          </div>
          <Badge className={getStatusColor(quote.status)}>
            {getStatusText(quote.status)}
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Partie principale */}
          <div className="lg:col-span-2 space-y-6">

            {/* Infos client */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Informations client
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p><strong>Nom:</strong> {quote.client_name || '—'}</p>
                  <p><strong>Entreprise:</strong> {quote.company_name || '—'}</p>
                </div>
              </CardContent>
            </Card>

            {/* Notes (s’il y en a) */}
            {quote.notes && (
              <Card>
                <CardHeader>
                  <CardTitle>Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{quote.notes}</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Total & Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Total TTC</p>
                  <p className="text-2xl font-bold">{Number(quote.total).toLocaleString()} €</p>
                </div>

                <Separator />

                <Button className="w-full" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Télécharger PDF
                </Button>

                {quote.status === 'draft' && (
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <Send className="h-4 w-4 mr-2" />
                    Envoyer au client
                  </Button>
                )}

                {quote.status === 'approved' && !quote.invoiceId && (
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    <Receipt className="h-4 w-4 mr-2" />
                    Générer facture
                  </Button>
                )}

                {quote.invoiceId && (
                  <Button asChild className="w-full" variant="outline">
                    <Link to={`/invoices/${quote.invoiceId}`}>
                      <Receipt className="h-4 w-4 mr-2" />
                      Voir la facture
                    </Link>
                  </Button>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Détails</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Date de création</p>
                  <p className="font-medium">{new Date(quote.created_at).toLocaleDateString('fr-FR')}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Statut</p>
                  <Badge className={getStatusColor(quote.status)}>
                    {getStatusText(quote.status)}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientQuoteView;

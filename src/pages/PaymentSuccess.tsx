
import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Download, Home, Receipt } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockInvoices } from '@/data/mockData';

const PaymentSuccess = () => {
  const { id } = useParams();
  const invoice = mockInvoices.find(i => i.id === id);

  if (!invoice) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Facture non trouvée</h1>
            <Button asChild>
              <Link to="/client/dashboard">Retour au tableau de bord</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        <Card className="text-center">
          <CardContent className="pt-8">
            <div className="mb-6">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Paiement réussi !</h1>
              <p className="text-gray-600">
                Votre paiement de <strong>{invoice.total.toLocaleString()}€</strong> a été traité avec succès.
              </p>
            </div>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-left">Détails du paiement</CardTitle>
              </CardHeader>
              <CardContent className="text-left space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Facture</p>
                    <p className="font-medium">{invoice.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Montant</p>
                    <p className="font-medium">{invoice.total.toLocaleString()}€</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Date de paiement</p>
                    <p className="font-medium">{new Date().toLocaleDateString('fr-FR')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Méthode</p>
                    <p className="font-medium">Carte bancaire</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-3">
              <Button className="w-full bg-green-600 hover:bg-green-700">
                <Download className="h-4 w-4 mr-2" />
                Télécharger le reçu
              </Button>
              
              <div className="grid grid-cols-2 gap-3">
                <Button asChild variant="outline">
                  <Link to="/client/dashboard">
                    <Home className="h-4 w-4 mr-2" />
                    Tableau de bord
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/client/invoices">
                    <Receipt className="h-4 w-4 mr-2" />
                    Mes factures
                  </Link>
                </Button>
              </div>
            </div>

            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <h3 className="font-medium text-green-800 mb-2">Que se passe-t-il maintenant ?</h3>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• Un reçu de paiement vous sera envoyé par email</li>
                <li>• Le prestataire sera notifié du paiement</li>
                <li>• Vous pouvez télécharger votre reçu à tout moment</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PaymentSuccess;

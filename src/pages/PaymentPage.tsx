
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { CreditCard, Shield, ArrowLeft, Receipt } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockInvoices } from '@/data/mockData';

const PaymentPage = () => {
  const { id } = useParams();
  const invoice = mockInvoices.find(i => i.id === id);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!invoice) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Facture non trouvée</h1>
            <Button asChild>
              <Link to="/client/invoices">Retour aux factures</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handlePayment = async () => {
    setIsProcessing(true);
    // Simulation du paiement
    setTimeout(() => {
      setIsProcessing(false);
      // Redirection vers la page de succès
      window.location.href = `/payment/success/${invoice.id}`;
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button asChild variant="outline" size="sm">
            <Link to={`/client/invoices/${invoice.id}`}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour
            </Link>
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">Paiement sécurisé</h1>
            <p className="text-gray-600">Facture {invoice.id}</p>
          </div>
          <div className="flex items-center gap-2 text-green-600">
            <Shield className="h-5 w-5" />
            <span className="text-sm font-medium">Paiement sécurisé SSL</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Informations de paiement
                </CardTitle>
                <CardDescription>
                  Vos informations sont protégées et chiffrées
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Payment Methods */}
                <div>
                  <Label className="text-base font-medium">Méthode de paiement</Label>
                  <div className="grid grid-cols-3 gap-4 mt-2">
                    <button
                      onClick={() => setPaymentMethod('card')}
                      className={`p-4 border rounded-lg text-center transition-colors ${
                        paymentMethod === 'card' 
                          ? 'border-red-500 bg-red-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <CreditCard className="h-6 w-6 mx-auto mb-2" />
                      <p className="text-sm font-medium">Carte bancaire</p>
                    </button>
                    <button
                      onClick={() => setPaymentMethod('paypal')}
                      className={`p-4 border rounded-lg text-center transition-colors ${
                        paymentMethod === 'paypal' 
                          ? 'border-red-500 bg-red-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="h-6 w-6 mx-auto mb-2 bg-blue-600 rounded"></div>
                      <p className="text-sm font-medium">PayPal</p>
                    </button>
                    <button
                      onClick={() => setPaymentMethod('stripe')}
                      className={`p-4 border rounded-lg text-center transition-colors ${
                        paymentMethod === 'stripe' 
                          ? 'border-red-500 bg-red-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="h-6 w-6 mx-auto mb-2 bg-purple-600 rounded"></div>
                      <p className="text-sm font-medium">Stripe</p>
                    </button>
                  </div>
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cardNumber">Numéro de carte</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        className="mt-1"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry">Date d'expiration</Label>
                        <Input
                          id="expiry"
                          placeholder="MM/AA"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          className="mt-1"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="cardName">Nom sur la carte</Label>
                      <Input
                        id="cardName"
                        placeholder="Tarek Benali"
                        className="mt-1"
                      />
                    </div>
                  </div>
                )}

                {/* Billing Address */}
                <div className="space-y-4">
                  <Label className="text-base font-medium">Adresse de facturation</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Prénom</Label>
                      <Input id="firstName" defaultValue="Tarek" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Nom</Label>
                      <Input id="lastName" defaultValue="Benali" className="mt-1" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="address">Adresse</Label>
                    <Input id="address" defaultValue="456 Avenue des Champs" className="mt-1" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">Ville</Label>
                      <Input id="city" defaultValue="Paris" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="postal">Code postal</Label>
                      <Input id="postal" defaultValue="75008" className="mt-1" />
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full bg-green-600 hover:bg-green-700 h-12 text-lg"
                >
                  {isProcessing ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Traitement en cours...
                    </div>
                  ) : (
                    `Payer ${invoice.total.toLocaleString()}€`
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Receipt className="h-5 w-5" />
                  Récapitulatif
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium">Facture: {invoice.id}</p>
                  <p className="text-sm text-gray-600">
                    Émise le {new Date(invoice.createdAt).toLocaleDateString('fr-FR')}
                  </p>
                </div>

                <Separator />

                <div>
                  <p className="font-medium mb-2">Prestataire:</p>
                  <p className="text-sm">Sarah Dubois</p>
                  <p className="text-sm text-gray-600">Sarah Freelance</p>
                </div>

                <Separator />

                <div>
                  <p className="font-medium mb-2">Services:</p>
                  <div className="space-y-2">
                    {invoice.items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span>{item.description}</span>
                        <span>{item.total.toLocaleString()}€</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Sous-total HT</span>
                    <span>{invoice.subtotal.toLocaleString()}€</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>TVA ({invoice.taxRate}%)</span>
                    <span>{invoice.taxAmount.toLocaleString()}€</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total à payer</span>
                    <span>{invoice.total.toLocaleString()}€</span>
                  </div>
                </div>

                <div className="mt-6 p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 text-blue-800 mb-1">
                    <Shield className="h-4 w-4" />
                    <p className="text-sm font-medium">Paiement sécurisé</p>
                  </div>
                  <p className="text-xs text-blue-600">
                    Vos informations sont protégées par un chiffrement de niveau bancaire
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;

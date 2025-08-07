
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Trash, Calculator, Save, Send, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import axios from 'axios';

interface Service {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

const NewQuote = () => {
  const { user } = useAuth();
  const [clients, setClients] = useState<{ id: number; name: string; email: string }[]>([]);
  const [client, setClient] = useState('');
  const [companies, setCompanies] = useState<{ id: number; name: string }[]>([]);
  const [company, setCompany] = useState(''); // id de la company sélectionnée

  const [services, setServices] = useState<Service[]>([
    { id: '1', description: '', quantity: 1, unitPrice: 0, total: 0 }
  ]);
  const [notes, setNotes] = useState('');
  const [vatRate] = useState(20); // TVA à 20%
  const validateForm = () => {
  if (!client) {
    alert("Veuillez sélectionner un client.");
    return false;
  }
  if (!company) {
    alert("Veuillez sélectionner une société.");
    return false;
  }
  for (const s of services) {
    if (!s.description.trim()) {
      alert("La description ne peut pas être vide.");
      return false;
    }
    if (s.quantity <= 0) {
      alert("La quantité doit être au moins 1.");
      return false;
    }
    if (s.unitPrice < 0) {
      alert("Le prix unitaire ne peut pas être négatif.");
      return false;
    }
  }
  return true;
};
  useEffect(() => {
  if (!user?.id) return;

  axios.get(`http://localhost:3000/companies`, {
    params: { user_id: user.id }
  })
  .then(res => setCompanies(res.data))
  .catch(err => console.error("Erreur chargement companies :", err));
}, [user]);

    useEffect(() => {
    if (!user?.id) return;

    axios
      .get(`http://localhost:3000/freelancer/${user.id}/clients`)
      .then((res) => setClients(res.data))
      .catch((err) => console.error("Erreur lors du chargement des clients acceptés :", err));
  }, [user]);

  const addService = () => {
    const newService: Service = {
      id: Date.now().toString(),
      description: '',
      quantity: 1,
      unitPrice: 0,
      total: 0
    };
    setServices([...services, newService]);
  };

  const removeService = (id: string) => {
    setServices(services.filter(service => service.id !== id));
  };

  const updateService = (id: string, field: keyof Service, value: string | number) => {
    setServices(services.map(service => {
      if (service.id === id) {
        const updated = { ...service, [field]: value };
        if (field === 'quantity' || field === 'unitPrice') {
          updated.total = updated.quantity * updated.unitPrice;
        }
        return updated;
      }
      return service;
    }));
  };

  const subtotal = services.reduce((sum, service) => sum + service.total, 0);
  const vatAmount = (subtotal * vatRate) / 100;
  const total = subtotal + vatAmount;

  const handleSaveDraft = async () => {
  if (!user || !user.id) return alert("Utilisateur non connecté");
  if (!validateForm()) return;

  const payload = {
    user_id: user.id,
    client_id: parseInt(client),
    company_id:  parseInt(company),

    status: "Draft",
    notes,
    services: services.map((s) => ({
      description: s.description,
      quantity: s.quantity,
      unit_price: s.unitPrice,
      tax_rate: vatRate,
    })),
  };

  try {
    const res = await axios.post("http://localhost:3000/quotations", payload);
    console.log("📝 Devis enregistré en brouillon :", res.data);
    alert("Brouillon enregistré !");
  } catch (err) {
    console.error("Erreur lors de l'enregistrement du brouillon :", err);
    alert("Erreur lors de l'enregistrement du brouillon.");
  }
};


  const handleSendQuote = async () => {
  if (!user || !user.id) return alert("Utilisateur non connecté");
  if (!validateForm()) return;

  const payload = {
    user_id: user.id,
    client_id: parseInt(client),
    company_id: parseInt(company),
// assure-toi que ce champ existe dans ton contexte `user`
    status: "Sent",
    notes,
    services: services.map((s) => ({
      description: s.description,
      quantity: s.quantity,
      unit_price: s.unitPrice,
      tax_rate: vatRate, // tu peux rendre ça dynamique plus tard
    })),
  };

  try {
    const res = await axios.post("http://localhost:3000/quotations", payload);
    console.log("✅ Devis envoyé :", res.data);
    alert("Devis envoyé avec succès !");
  } catch (err) {
    console.error("❌ Erreur lors de l'envoi :", err);
    alert("Erreur lors de l'envoi du devis.");
  }
};


  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Nouveau Devis</h1>
          <p className="text-gray-600">Créez un devis pour votre client</p>
        </div>

        <div className="space-y-6">
          {/* Client Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Client
              </CardTitle>
              <CardDescription>Sélectionnez ou ajoutez un client</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <Label htmlFor="client">Client existant</Label>
                  <Select value={client} onValueChange={setClient}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choisir un client..." />
                    </SelectTrigger>
                    <SelectContent>
                      {clients.map((c) => (
                        <SelectItem key={c.id} value={String(c.id)}>
                          {c.name} - {c.email}
                        </SelectItem>
                      ))}
                    </SelectContent>

                  </Select>
                </div>
                <div className="flex items-end">
                  <Button variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Nouveau client
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
  <CardHeader>
    <CardTitle>Société</CardTitle>
    <CardDescription>Sélectionnez la société liée au devis</CardDescription>
  </CardHeader>
  <CardContent>
    <Select value={company} onValueChange={setCompany}>
      <SelectTrigger>
        <SelectValue placeholder="Choisir une société..." />
      </SelectTrigger>
      <SelectContent>
        {companies.map((c) => (
          <SelectItem key={c.id} value={String(c.id)}>
            {c.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </CardContent>
</Card>

          {/* Services */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Prestations
                </span>
                <Button onClick={addService} size="sm" className="bg-red-600 hover:bg-red-700">
                  <Plus className="h-4 w-4 mr-1" />
                  Ajouter
                </Button>
              </CardTitle>
              <CardDescription>Détaillez vos prestations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {services.map((service, index) => (
                  <div key={service.id} className="grid grid-cols-12 gap-4 items-end p-4 bg-gray-50 rounded-lg">
                    <div className="col-span-5">
                      <Label htmlFor={`desc-${service.id}`}>Description</Label>
                      <Input
                        id={`desc-${service.id}`}
                        value={service.description}
                        onChange={(e) => updateService(service.id, 'description', e.target.value)}
                        placeholder="Développement site web..."
                      />
                    </div>
                    <div className="col-span-2">
                      <Label htmlFor={`qty-${service.id}`}>Quantité</Label>
                      <Input
                        id={`qty-${service.id}`}
                        type="number"
                        min="1"
                        value={service.quantity}
                        onChange={(e) => updateService(service.id, 'quantity', parseInt(e.target.value) || 0)}
                      />
                    </div>
                    <div className="col-span-2">
                      <Label htmlFor={`price-${service.id}`}>Prix unitaire</Label>
                      <Input
                        id={`price-${service.id}`}
                        type="number"
                        min="0"
                        step="0.01"
                        value={service.unitPrice}
                        onChange={(e) => updateService(service.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                      />
                    </div>
                    <div className="col-span-2">
                      <Label>Total</Label>
                      <div className="h-10 flex items-center font-semibold">
                        {service.total.toFixed(2)}€
                      </div>
                    </div>
                    <div className="col-span-1">
                      {services.length > 1 && (
                        <Button
                          onClick={() => removeService(service.id)}
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Récapitulatif</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Sous-total HT</span>
                  <span className="font-semibold">{subtotal.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between">
                  <span>TVA ({vatRate}%)</span>
                  <span className="font-semibold">{vatAmount.toFixed(2)}€</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total TTC</span>
                    <span>{total.toFixed(2)}€</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card>
            <CardHeader>
              <CardTitle>Notes (facultatives)</CardTitle>
              <CardDescription>Ajoutez des informations complémentaires</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Conditions de paiement, délais, etc..."
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-4">
            <Button onClick={handleSaveDraft} variant="outline" className="flex-1">
              <Save className="h-4 w-4 mr-2" />
              Enregistrer en brouillon
            </Button>
            <Button onClick={handleSendQuote} className="flex-1 bg-red-600 hover:bg-red-700">
              <Send className="h-4 w-4 mr-2" />
              Envoyer le devis
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewQuote;

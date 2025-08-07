import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Card, CardContent, CardDescription, CardHeader, CardTitle
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CalendarDays, Save, FileText, Banknote, Plus, Trash } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const NewInvoice = () => {
  const { user } = useAuth();

  const [clients, setClients] = useState<{ id: number; name: string; email: string }[]>([]);
  const [client, setClient] = useState('');
  const [companies, setCompanies] = useState<{ id: number; name: string }[]>([]);
  const [company, setCompany] = useState('');
  const [quotationId, setQuotationId] = useState('');
  const [quotations, setQuotations] = useState<{ id: number }[]>([]);
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('Unpaid');

  const [items, setItems] = useState([
    { description: '', quantity: 1, unit_price: 0, tax_rate: 0 }
  ]);

  useEffect(() => {
    if (!user?.id) return;

    axios.get('http://localhost:3000/companies', { params: { user_id: user.id } })
      .then(res => setCompanies(res.data))
      .catch(err => console.error("Erreur chargement companies :", err));

    axios.get(`http://localhost:3000/freelancer/${user.id}/clients`)
      .then(res => setClients(res.data))
      .catch(err => console.error("Erreur chargement clients :", err));
  }, [user]);

  useEffect(() => {
    if (user?.id) {
      axios.get(`http://localhost:3000/quotations/freelancer/${user.id}`)
        .then(res => setQuotations(res.data))
        .catch(err => console.error("Erreur chargement devis :", err));
    }
  }, [user]);

  const handleAddItem = () => {
    setItems([...items, { description: '', quantity: 1, unit_price: 0, tax_rate: 0 }]);
  };

  const handleRemoveItem = (index: number) => {
    const updated = [...items];
    updated.splice(index, 1);
    setItems(updated);
  };

  const handleItemChange = (index: number, field: string, value: any) => {
    const updated = [...items];
    updated[index][field] = field === 'description' ? value : parseFloat(value) || 0;
    setItems(updated);
  };

  const handleSubmit = async () => {
    if (!user?.id || !client || !company || items.length === 0) {
      return alert("Veuillez remplir tous les champs obligatoires, y compris au moins un item.");
    }

    const payload = {
      quotation_id: quotationId === "none" ? null : parseInt(quotationId),
      user_id: user.id,
      client_id: parseInt(client),
      company_id: parseInt(company),
      due_date: dueDate,
      status,
      items
    };
    console.log("Payload envoyé :", payload);

    try {
      const res = await axios.post('http://localhost:3000/invoices', payload);
      console.log("✅ Facture créée :", res.data);
      alert("Facture créée avec succès !");
    } catch (err) {
      console.error("❌ Erreur création facture :", err);
      alert("Erreur lors de la création de la facture.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Nouvelle Facture</h1>
        <p className="text-gray-600">Générez une facture pour votre client</p>

        {/* Client */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5" />Client</CardTitle>
            <CardDescription>Sélectionnez un client</CardDescription>
          </CardHeader>
          <CardContent>
            <Select value={client} onValueChange={setClient}>
              <SelectTrigger>
                <SelectValue placeholder="Choisir un client..." />
              </SelectTrigger>
              <SelectContent>
                {clients.map(c => (
                  <SelectItem key={c.id} value={String(c.id)}>{c.name} - {c.email}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Société */}
        <Card>
          <CardHeader><CardTitle>Société</CardTitle></CardHeader>
          <CardContent>
            <Select value={company} onValueChange={setCompany}>
              <SelectTrigger>
                <SelectValue placeholder="Choisir une société..." />
              </SelectTrigger>
              <SelectContent>
                {companies.map(c => (
                  <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Devis lié */}
        <Card>
          <CardHeader><CardTitle>Associer à un devis (facultatif)</CardTitle></CardHeader>
          <CardContent>
            <Select value={quotationId} onValueChange={setQuotationId}>
              <SelectTrigger><SelectValue placeholder="Aucun devis sélectionné" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Aucun</SelectItem>
                {quotations.map(q => (
                  <SelectItem key={q.id} value={String(q.id)}>Devis #{q.id}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Échéance */}
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><CalendarDays className="h-5 w-5" />Date d'échéance</CardTitle></CardHeader>
          <CardContent>
            <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </CardContent>
        </Card>

        {/* Statut */}
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Banknote className="h-5 w-5" />Statut</CardTitle></CardHeader>
          <CardContent>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger><SelectValue placeholder="Statut..." /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Unpaid">Impayée</SelectItem>
                <SelectItem value="Paid">Payée</SelectItem>
                <SelectItem value="Overdue">En retard</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Lignes de facturation */}
        <Card>
          <CardHeader>
            <CardTitle>Lignes de facturation</CardTitle>
            <CardDescription>Ajoutez des services à facturer</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {items.map((item, index) => (
              <div key={index} className="grid grid-cols-5 gap-2 items-center">
                <Input placeholder="Description" value={item.description}
                  onChange={(e) => handleItemChange(index, 'description', e.target.value)} className="col-span-2" />
                <Input type="number" step="0.1" placeholder="Quantité" value={item.quantity}
                  onChange={(e) => handleItemChange(index, 'quantity', e.target.value)} />
                <Input type="number" step="0.01" placeholder="Prix unitaire" value={item.unit_price}
                  onChange={(e) => handleItemChange(index, 'unit_price', e.target.value)} />
                <Input type="number" step="0.1" placeholder="TVA (%)" value={item.tax_rate}
                  onChange={(e) => handleItemChange(index, 'tax_rate', e.target.value)} />
                {items.length > 1 && (
                  <Button variant="ghost" onClick={() => handleRemoveItem(index)}>
                    <Trash className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button variant="outline" onClick={handleAddItem} className="w-full mt-2">
              <Plus className="h-4 w-4 mr-2" /> Ajouter une ligne
            </Button>
          </CardContent>
        </Card>

        {/* Enregistrer */}
        <Button className="w-full bg-red-600 hover:bg-red-700" onClick={handleSubmit}>
          <Save className="h-4 w-4 mr-2" />Enregistrer la facture
        </Button>
      </div>
    </div>
  );
};

export default NewInvoice;

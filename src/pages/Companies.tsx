import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Building, Plus, Upload, Star, Edit, Trash, Users } from 'lucide-react';
import { mockCompanies, mockClients } from '@/data/mockData';
import axios from 'axios';
import { useAuth } from '@/contexts/AuthContext';

const Companies = () => {
   const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'companies' | 'clients'>('companies');
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    taxNumber: '',
    logo: ''
  });
  const [editingCompany, setEditingCompany] = useState<null | any>(null);
  const [companies, setCompanies] = useState([]);
  const [clients, setClients] = useState([]);

  useEffect(() => {
    if (!user?.id) return;

    axios
      .get(`http://localhost:3000/freelancer/${user.id}/clients`)
      .then((res) => setClients(res.data))
      .catch((err) =>
        console.error("Erreur lors du chargement des clients acceptés :", err)
      );
  }, [user]);

  useEffect(() => {
    if (!user?.id) return;
    axios
      .get(`http://localhost:3000/companies?user_id=${user.id}`)
      .then((res) => setCompanies(res.data))
      .catch((err) => console.error("Erreur chargement sociétés:", err));
  }, [user]);

  useEffect(() => {
    if (editingCompany) {
      setFormData({
        name: editingCompany.name,
        email: editingCompany.email,
        phone: editingCompany.phone,
        address: editingCompany.address,
        taxNumber: editingCompany.tax_id,
        logo: editingCompany.logo || '',
      });
      setShowForm(true);
    }
  }, [editingCompany]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const form = new FormData();
    form.append('user_id', String(user.id));
    form.append('name', formData.name);
    form.append('email', formData.email);
    form.append('phone', formData.phone);
    form.append('address', formData.address);
    form.append('tax_id', formData.taxNumber);
    form.append('is_default', 'false'); // ou 'true' si nécessaire

    if (formData.logo) {
      form.append('logo', formData.logo); // Fichier image
    }

    const res = await axios.post('http://localhost:3000/companies', form, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });

    setCompanies((prev) => [...prev, res.data]);
    handleCancel();
  } catch (err) {
    console.error("Erreur création société:", err);
  }
};



 const handleUpdateCompany = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!editingCompany) return;

  try {
    const form = new FormData();
    form.append('user_id', String(user.id));
    form.append('name', formData.name);
    form.append('email', formData.email);
    form.append('phone', formData.phone);
    form.append('address', formData.address);
    form.append('tax_id', formData.taxNumber);
    form.append('is_default', String(editingCompany.is_default)); // true/false as string

    if (formData.logo) {
      form.append('logo', formData.logo); // Fichier image
    }

    await axios.put(`http://localhost:3000/companies/${editingCompany.id}`, form, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });

    setCompanies(companies.map(c => c.id === editingCompany.id ? { ...c, ...formData } : c));
    handleCancel();
  } catch (err) {
    console.error("Erreur modification société:", err);
  }
};



  const handleCancel = () => {
    setShowForm(false);
    setEditingCompany(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      taxNumber: '',
      logo: '',
    });
  };

  const handleDeleteCompany = async (id: number) => {
    try {
      await axios.delete(`http://localhost:3000/companies/${id}`);
      setCompanies((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error("Erreur suppression société:", err);
    }
  };

   const [clientFormData, setClientFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    address: ''
  });

  const [showClientForm, setShowClientForm] = useState(false);
  const handleClientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Client created:', clientFormData);
    setShowClientForm(false);
  };
    const handleClientInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setClientFormData({
      ...clientFormData,
      [e.target.name]: e.target.value
    });
  };
  return (
     <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gestion</h1>
            <p className="text-gray-600">Gérez vos entreprises et clients</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab('companies')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'companies'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Building className="h-4 w-4 mr-2 inline" />
            Mes Entreprises
          </button>
          <button
            onClick={() => setActiveTab('clients')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'clients'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Users className="h-4 w-4 mr-2 inline" />
            Mes Clients
          </button>
        </div>

        {/* Companies Tab */}
        {activeTab === 'companies' && (
          <>
            <div className="flex justify-end mb-6">
              <Button 
                onClick={() => setShowForm(true)}
                className="bg-red-600 hover:bg-red-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Ajouter une entreprise
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {companies.map((company: any) => (
                <Card key={company.id} className="relative">
                  {company.is_default && (
                    <Badge className="absolute top-4 right-4 bg-green-100 text-green-800">
                      <Star className="h-3 w-3 mr-1" fill="currentColor" />
                      Par défaut
                    </Badge>
                  )}
                  <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {company.logo && (
                      <img
                        src={`http://localhost:3000/uploads/${company.logo}`}
                        alt="Logo"
                        className="h-6 w-6 rounded-full object-cover"
                      />
                    )}
                    {company.name}
                </CardTitle>

                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium">{company.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Téléphone</p>
                      <p className="font-medium">{company.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Adresse</p>
                      <p className="font-medium">{company.address}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Numéro fiscal</p>
                      <p className="font-medium">{company.tax_id}</p>
                    </div>
                    <div className="flex gap-2 pt-4">
                    <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setEditingCompany(company)}
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Modifier
                   </Button>
                      {!company.is_default && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => handleDeleteCompany(company.id)}
                        >
                          <Trash className="h-4 w-4 mr-1" />
                          Supprimer
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {showForm && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="h-5 w-5" />
                    {editingCompany ? "Modifier l'entreprise" : "Nouvelle entreprise"}
                  </CardTitle>
                  <CardDescription>
                    {editingCompany ? "Modifiez les informations de votre entreprise" : "Ajoutez les informations de votre entreprise"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={editingCompany ? handleUpdateCompany : handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nom de l'entreprise *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Ex: Mon Entreprise SARL"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="contact@monentreprise.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Téléphone</Label>
                        <Input
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+33 1 23 45 67 89"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="taxNumber">Numéro fiscal</Label>
                        <Input
                          id="taxNumber"
                          name="taxNumber"
                          value={formData.taxNumber}
                          onChange={handleInputChange}
                          placeholder="FR123456789"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Adresse complète</Label>
                      <Textarea
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="123 Rue de la République, 75001 Paris, France"
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="logo">Logo de l'entreprise</Label>
                      <Input
                        id="logo"
                        name="logo"
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setFormData({ ...formData, logo: file });
                          }
                        }}
                      />
                      <span className="text-sm text-gray-500">Format: PNG, JPG (max 2MB)</span>
                    </div>


                    <div className="flex gap-3">
                      <Button type="submit" className="bg-red-600 hover:bg-red-700">
                        Créer l'entreprise
                      </Button>
                    <Button 
                      type="button" 
                      variant="outline"
                      onClick={handleCancel}
                    >
                      Annuler
                    </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}
          </>
        )}

        {/* Clients Tab */}
        {activeTab === 'clients' && (
          <>
            <div className="flex justify-end mb-6">
              <Button 
                onClick={() => setShowClientForm(true)}
                className="bg-red-600 hover:bg-red-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Ajouter un client
              </Button>
            </div>

            {/* Existing Clients */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
    {clients.length === 0 ? (
      <p className="text-gray-600">Aucun client accepté pour l’instant.</p>
    ) : (
      clients.map((client) => (
        <Card key={client.id}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              {client.full_name}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-medium">{client.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Téléphone</p>
              <p className="font-medium">{client.phone || "Non renseigné"}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Adresse</p>
              <p className="font-medium">{client.address || "Non renseignée"}</p>
            </div>
          
          </CardContent>
        </Card>
      ))
    )}
  </div>


            {/* Add New Client Form */}
            {showClientForm && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Nouveau client
                  </CardTitle>
                  <CardDescription>
                    Ajoutez les informations de votre client
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleClientSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="clientName">Nom complet *</Label>
                        <Input
                          id="clientName"
                          name="name"
                          value={clientFormData.name}
                          onChange={handleClientInputChange}
                          placeholder="Ex: Jean Dupont"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="clientEmail">Email *</Label>
                        <Input
                          id="clientEmail"
                          name="email"
                          type="email"
                          value={clientFormData.email}
                          onChange={handleClientInputChange}
                          placeholder="jean@entreprise.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="clientPhone">Téléphone</Label>
                        <Input
                          id="clientPhone"
                          name="phone"
                          value={clientFormData.phone}
                          onChange={handleClientInputChange}
                          placeholder="+33 1 23 45 67 89"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="clientCompany">Entreprise</Label>
                        <Input
                          id="clientCompany"
                          name="company"
                          value={clientFormData.company}
                          onChange={handleClientInputChange}
                          placeholder="Nom de l'entreprise"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="clientAddress">Adresse complète</Label>
                      <Textarea
                        id="clientAddress"
                        name="address"
                        value={clientFormData.address}
                        onChange={handleClientInputChange}
                        placeholder="123 Rue de la République, 75001 Paris, France"
                        rows={3}
                      />
                    </div>

                    <div className="flex gap-3">
                      <Button type="submit" className="bg-red-600 hover:bg-red-700">
                        Créer le client
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline"
                        onClick={() => setShowClientForm(false)}
                      >
                        Annuler
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Companies;

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Save, Camera, User, Mail } from 'lucide-react';

const ProfilClient = () => {
  const { user } = useAuth();
  const [clientId, setClientId] = useState<number | null>(null);
 // suppose que le client est loggé comme user
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    tax_id: '',
    profile_picture: ''
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (user?.id) {
    axios
      .get(`http://localhost:3000/clients/by-user/${user.id}`)
      .then((res) => {
        const client = res.data;
        setClientId(client.id); // ✅ ID réel du client dans la table clients
        setFormData((prev) => ({
          ...prev,
          name: client.name || "",
          email: client.email || "",
          address: client.address || "",
          tax_id: client.tax_id || "",
          logo: client.logo || "", // si tu ajoutes une colonne logo
        }));
        if (client.logo) {
          setPreviewUrl(`http://localhost:3000/uploads/${client.logo}`);
        }
      })
      .catch((err) => console.error("Erreur chargement client:", err));
    }
    }, [user]);



  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) return;

    const data = new FormData();
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('address', formData.address);
    data.append('tax_id', formData.tax_id);
    if (selectedFile) data.append('profile_picture', selectedFile);

    try {
      await axios.put(`http://localhost:3000/clients/${clientId}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
    });

      setStatusMessage('✅ Profil client mis à jour avec succès');
    } catch (err) {
      console.error(err);
      setStatusMessage('❌ Erreur lors de la mise à jour');
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="h-5 w-5" /> Photo de profil
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <Avatar className="w-32 h-32">
              <AvatarImage src={previewUrl || "/placeholder.svg"} />
              <AvatarFallback>
                {formData.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <Input type="file" accept="image/*" onChange={handleFileChange} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              <User className="h-5 w-5 inline mr-2" />
              Infos personnelles
            </CardTitle>
            <CardDescription>Modifiez les données de votre profil</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nom</Label>
                <Input name="name" value={formData.name} onChange={handleInputChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input name="email" value={formData.email} onChange={handleInputChange} type="email" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Adresse</Label>
                <Input name="address" value={formData.address} onChange={handleInputChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tax_id">Numéro fiscal</Label>
                <Input name="tax_id" value={formData.tax_id} onChange={handleInputChange} />
              </div>

              <Button type="submit" className="w-full bg-red-600 hover:bg-red-700">
                <Save className="h-4 w-4 mr-2" />
                Enregistrer les modifications
              </Button>
            </form>
          </CardContent>
        </Card>

        {statusMessage && <p className="text-center text-blue-600">{statusMessage}</p>}
      </div>
    </div>
  );
};

export default ProfilClient;

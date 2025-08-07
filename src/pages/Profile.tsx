import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "@/contexts/AuthContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera, Save, User, Mail, Lock } from "lucide-react";

const Profile = () => {
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    address: "",
    tax_number: "",
    phone: "",
    profile_picture: "", // URL ou chemin généré par backend
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    description: "",
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    if (user?.id) {
      axios
        .get(`http://localhost:3000/users/${user.id}`)
        .then((res) => {
          setFormData((prev) => ({
            ...prev,
            full_name: res.data.full_name || "",
            email: res.data.email || "",
            address: res.data.address || "",
            tax_number: res.data.tax_number || "",
            phone: res.data.phone || "",
            profile_picture: res.data.profile_picture || "",
            description: res.data.description || "",

          }));
          if (res.data.profile_picture) {
            setPreviewUrl(res.data.profile_picture);
          }
        })
        .catch((err) => console.error("Erreur chargement profil:", err));
    }
  }, [user]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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

    try {
      const data = new FormData();
      data.append("full_name", formData.full_name);
      data.append("email", formData.email);
      data.append("address", formData.address);
      data.append("tax_number", formData.tax_number);
      data.append("phone", formData.phone);
      data.append("description", formData.description);

      if (selectedFile) {
        data.append("profile_picture", selectedFile);
      }

      await axios.put(`http://localhost:3000/users/${user.id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setStatusMessage("✅ Profil mis à jour avec succès");
    } catch (error) {
      console.error(error);
      setStatusMessage("❌ Erreur lors de la mise à jour");
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) return;

    if (formData.newPassword !== formData.confirmPassword) {
      return setStatusMessage("❌ Les mots de passe ne correspondent pas");
    }

    try {
      await axios.put(`http://localhost:3000/users/${user.id}/password`, {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      });

      setFormData((prev) => ({
        ...prev,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      }));

      setStatusMessage("✅ Mot de passe mis à jour");
    } catch (error: any) {
      setStatusMessage(
        error.response?.data?.message || "❌ Erreur changement mot de passe"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Mon Profil</h1>
          <p className="text-gray-600">Gérez vos informations personnelles</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Avatar */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Photo de profil
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center space-y-4">
              <Avatar className="w-32 h-32">
                <AvatarImage
                  src={previewUrl || "/placeholder.svg"}
                  alt="Photo de profil"
                />
                <AvatarFallback className="text-2xl">
                  {formData.full_name?.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <Input type="file" accept="image/*" onChange={handleFileChange} />
            </CardContent>
          </Card>

          {/* Informations personnelles */}
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Informations personnelles
                    </CardTitle>
                    <CardDescription>Modifiez vos données personnelles</CardDescription>
                  </CardHeader>
                  <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
      {["full_name", "email", "address", "tax_number", "phone"].map((field) => (
        <div className="space-y-2" key={field}>
          <Label htmlFor={field}>
            {field === "full_name"
              ? "Nom complet"
              : field === "email"
              ? "Email"
              : field === "address"
              ? "Adresse"
              : field === "tax_number"
              ? "Numéro fiscal"
              : "Téléphone"}
          </Label>

          <Input
            name={field}
            value={(formData as any)[field]}
            onChange={handleInputChange}
            placeholder={field}
            type={field === "email" ? "email" : "text"}
          />
        </div>
      ))}

      {/* Champ Description */}
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          placeholder="Décrivez vos compétences, votre expérience, etc."
          rows={4}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-red-600"
        />
      </div>

      <Button type="submit" className="w-full bg-red-600 hover:bg-red-700">
        <Save className="h-4 w-4 mr-2" />
        Enregistrer les modifications
      </Button>
    </form>

              </CardContent>
            </Card>

            {/* Changement mot de passe */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  Changer le mot de passe
                </CardTitle>
                <CardDescription>
                  Entrez votre mot de passe actuel et un nouveau
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePasswordChange} className="space-y-4">
                  {["currentPassword", "newPassword", "confirmPassword"].map((field) => (
                    <div className="space-y-2" key={field}>
                      <Label htmlFor={field}>
                        {field === "currentPassword"
                          ? "Mot de passe actuel"
                          : field === "newPassword"
                          ? "Nouveau mot de passe"
                          : "Confirmer le mot de passe"}
                      </Label>
                      <Input
                        name={field}
                        type="password"
                        value={(formData as any)[field]}
                        onChange={handleInputChange}
                        placeholder="••••••••"
                      />
                    </div>
                  ))}

                  <Button type="submit" variant="outline" className="w-full">
                    <Lock className="h-4 w-4 mr-2" />
                    Changer le mot de passe
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Message */}
            {statusMessage && (
              <p className="text-center text-sm text-blue-600 mt-2">{statusMessage}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

import React, { useState } from "react";
import axios from "axios";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, Lock, User, Phone, BadgePercent, Building } from "lucide-react";

// 👇 Props pour basculer vers login
const SignupSection = ({ switchToLogin }: { switchToLogin: () => void }) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [taxNumber, setTaxNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("freelancer");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await axios.post("http://localhost:3000/users", {
        email,
        password,
        full_name: fullName,
        address,
        tax_number: taxNumber,
        phone,
        role,
      });

      // ✅ Après inscription, retour à la connexion
      switchToLogin();
    } catch (err: any) {
      setError(err.response?.data?.message || "Erreur lors de l'inscription.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-transparent">
      <Card className="w-[400px] shadow-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Créer un compte</CardTitle>
          <CardDescription className="text-center">
            Rejoignez-nous pour commencer
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="text-red-500 text-sm text-center">{error}</div>}

            <div>
              <Label htmlFor="fullName">Nom complet</Label>
              <div className="relative">
                <User className="absolute left-2 top-2.5 w-4 h-4 text-gray-400" />
                <Input
                  id="fullName"
                  type="text"
                  placeholder="ex: Sarah Dubois"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="pl-8"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-2 top-2.5 w-4 h-4 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="ex: sarah@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-8"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="address">Adresse</Label>
              <div className="relative">
                <Building className="absolute left-2 top-2.5 w-4 h-4 text-gray-400" />
                <Input
                  id="address"
                  type="text"
                  placeholder="ex: 123 Rue Principale"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="taxNumber">Numéro fiscal</Label>
              <div className="relative">
                <BadgePercent className="absolute left-2 top-2.5 w-4 h-4 text-gray-400" />
                <Input
                  id="taxNumber"
                  type="text"
                  placeholder="ex: 123456789"
                  value={taxNumber}
                  onChange={(e) => setTaxNumber(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="phone">Téléphone</Label>
              <div className="relative">
                <Phone className="absolute left-2 top-2.5 w-4 h-4 text-gray-400" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="ex: +21612345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Lock className="absolute left-2 top-2.5 w-4 h-4 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-8"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="role">Rôle</Label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full border rounded px-3 py-2 text-sm text-gray-700"
              >
                <option value="freelancer">Prestataire</option>
                <option value="client">Client</option>
              </select>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Création..." : "Créer un compte"}
            </Button>

            <p className="text-center text-sm text-gray-600">
              Vous avez déjà un compte ?{" "}
              <button
                type="button"
                className="text-blue-600 underline"
                onClick={switchToLogin}
              >
                Se connecter
              </button>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignupSection;

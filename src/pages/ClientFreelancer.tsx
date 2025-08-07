import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Mail } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

interface Freelancer {
  id: number;
  full_name: string;
  email: string;
  profile_picture: string | null;
   description: string | null; 
}

const ClientFreelancer = () => {
  const [freelancers, setFreelancers] = useState<Freelancer[]>([]);
  const { user } = useAuth(); // récupérer l'utilisateur connecté
  const [acceptedFreelancers, setAcceptedFreelancers] = useState<number[]>([]);
  const [pendingRequests, setPendingRequests] = useState<number[]>([]);


const handleContact = async (freelancerId: number) => {
  try {
    const clientId = user?.id;
    if (!clientId) return alert("Utilisateur non connecté");

    await axios.post("http://localhost:3000/contact-requests", {
      client_id: clientId,
      freelancer_id: freelancerId,
    });

    setPendingRequests((prev) => [...prev, freelancerId]); // marquer comme demande envoyée
    alert("Demande envoyée !");
  } catch (error) {
    console.error("Erreur envoi demande:", error);
    alert("Erreur lors de l'envoi de la demande");
  }
};

 useEffect(() => {
  if (user?.id) {
    axios
      .get(`http://localhost:3000/clients/${user.id}/freelancers`) 
      .then((res) => {
        const ids = res.data.map((f: Freelancer) => f.id);
        setAcceptedFreelancers(ids);
      })
      .catch((err) => console.error("Erreur chargement freelancers acceptés:", err));
  }
 }, [user]);


  useEffect(() => {
    axios
      .get("http://localhost:3000/users")
      .then((res) => {
        const filtered = res.data.filter((user: any) => user.role === "freelancer");
        setFreelancers(filtered);
      })
      .catch((err) => console.error("Erreur chargement freelancers:", err));
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Prestataires disponibles</h1>

      {freelancers.length === 0 ? (
        <p>Aucun prestataire pour le moment.</p>
      ) : (
        <div className="space-y-4">
          {freelancers.map((freelancer) => (
            <div
              key={freelancer.id}
              className="flex items-center justify-between p-4 border rounded-lg shadow-sm bg-white"
            >
              <div className="flex items-center space-x-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage
                    src={
                      freelancer.profile_picture
                        ? `http://localhost:3000${freelancer.profile_picture}`
                        : "/placeholder.svg"
                    }
                    alt={freelancer.full_name}
                  />
                  <AvatarFallback>
                    {freelancer.full_name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-medium">{freelancer.full_name}</p>

                    {freelancer.description && (
                      <p className="text-sm text-gray-500">{freelancer.description}</p>
                    )}

                    <p className="text-sm text-gray-600">{freelancer.email}</p>
                </div>


              </div>

            {acceptedFreelancers.includes(freelancer.id) ? (
              <Button variant="success" disabled>
                ✅ Accepté
              </Button>
            ) : pendingRequests.includes(freelancer.id) ? (
              <Button variant="outline" disabled>
                Demande envoyée
              </Button>
            ) : (
              <Button variant="outline" onClick={() => handleContact(freelancer.id)}>
                <Mail className="w-4 h-4 mr-2" />
                Ajouter
              </Button>
      )}


            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClientFreelancer;

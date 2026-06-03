import { useState } from "react";

export default function Members() {
  const [members] = useState([
    { nom: "iyad", role: "Robotique" },
    { nom: "badr", role: "IoT" },
    { nom: "amin", role: "IA" },
    { nom: "jihan", role: "Robotique" },
  ]);

  const [showRoles, setShowRoles] = useState(false);

  const getLevel = (role) => {
    if (role === "IA") return "Avancé";
    if (role === "IoT") return "Intermédiaire";
    return "Débutant";
  };

  return (
    <div className="mt-10 text-center">
      <h1 className="text-2xl font-bold text-sky-700">
        Membres du Club Robotique & IoT 🤖
      </h1>

      <ul className="mt-6 space-y-3">
        {members.map((m, i) => (
          <li key={i} className="bg-gray-100 p-3 rounded w-64 mx-auto">
            <p className="font-bold">{m.nom}</p>

            {showRoles && (
              <>
                <p>Rôle: {m.role}</p>
                <p className="text-indigo-600">
                  Niveau: {getLevel(m.role)}
                </p>
              </>
            )}
          </li>
        ))}
      </ul>

      <button
        onClick={() => setShowRoles(!showRoles)}
        className="mt-6 bg-sky-600 text-white px-4 py-2 rounded"
      >
        {showRoles ? "Masquer détails" : "Afficher rôles"}
      </button>
    </div>
  );
}
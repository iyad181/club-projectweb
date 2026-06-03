export default function Evenements() {
  const events = [
    "Introduction à la Robotique",
    "Atelier Arduino & IoT",
    "Hackathon FSBM",
    "Projet Smart Home"
  ];

  return (
    <div className="mt-10 text-center">
      <h1 className="text-2xl font-bold">Événements du Club</h1>

      <ul className="mt-4 space-y-2">
        {events.map((e, i) => (
          <li key={i} className="text-gray-700">
             {e}
          </li>
        ))}
      </ul>
    </div>
  );
}
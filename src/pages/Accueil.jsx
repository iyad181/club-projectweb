export default function Accueil() {
  return (
    <div className="justify-center mt-6 text-gray-700 text-left max-w-3xl space-y-2">
        <h1 className="text-4xl font-bold text-sky-600">
        Club de Robotique & IoT (CRIoT) - FSBM
      </h1>

      
      <p className="mt-6 text-gray-700 max-w-3xl leading-relaxed">
        Vous êtes étudiant(e) à la FSBM ? vous êtes intéressé(e) par l'électronique et la programmation ?
        avez-vous déjà programmé une carte électronique ? Votre chance est avec nous.
        <br /><br />
        Le Club de Robotique et IoT "CRIoT" à la FSBM vise principalement à :
      </p>

      <ul className="mt-6 text-gray-700 text-left max-w-3xl space-y-2">

         <li>▪︎ Promouvoir l’électronique, la robotique, l'IoT, et le partage des connaissances;</li>

         <li>▪︎ Donner une première expérience pratique aux futurs ingénieurs et chercheurs dans le domaine de la robotique et leur permettre de concevoir, programmer et entretenir des systèmes robotiques utilisés dans l’industrie;</li>

         <li>▪︎ Organiser chaque année des compétitions internes, événements, séminaires scientifiques et participer à des compétitions nationales et internationales.</li>

      </ul>

     
      <p className="mt-6 text-gray-600 max-w-2xl">
        ▪︎ Pour nous rejoindre, veuillez remplir le formulaire d’inscription.
        <br />
        ▪︎ Contact : riot.fsbm@gmail.com
      </p>

      
      <button className="mt-6 bg-sky-700 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
        Rejoindre le club
      </button>

    </div>
  );
}
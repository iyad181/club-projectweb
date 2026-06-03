import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <header className="bg-white shadow">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center py-4 px-6">

        {/* Logo */}
        <div className="flex items-center md:mr-auto">
          <img src={logo} alt="Club Logo" className="h-16 w-auto" />
        </div>

        {/* Links */}
        <nav className="flex flex-col md:flex-row items-start gap-4 md:gap-10 mt-4 md:mt-0 text-gray-700">

          <NavLink to="/" className="hover:text-indigo-600 transition">
            Accueil
          </NavLink>

          <NavLink to="/membres" className="hover:text-indigo-600 transition">
            Membres
          </NavLink>

          <NavLink to="/evenements" className="hover:text-indigo-600 transition">
            Événements
          </NavLink>

          <NavLink to="/contact" className="hover:text-indigo-600 transition">
            Contact
          </NavLink>

        </nav>

      </div>
    </header>
  );
}
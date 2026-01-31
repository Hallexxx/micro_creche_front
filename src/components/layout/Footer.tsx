import {Baby} from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#0B1220] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#1E63FF] to-[#6EA8FF] rounded-xl flex items-center justify-center">
                <Baby className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">PlanningCrèche</span>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-md">
              La solution complète pour gérer les plannings de vos employés et enfants en micro-crèche. Simple, moderne et sécurisée.
            </p>
          </div>

          {/* Liens Légaux */}
          <div>
            <h3 className="font-bold text-lg mb-4">Légal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/cgu" className="text-gray-400 hover:text-white transition-colors">
                  Conditions d'utilisation
                </Link>
              </li>
              <li>
                <Link to="/cgv" className="text-gray-400 hover:text-white transition-colors">
                  Conditions de vente
                </Link>
              </li>
              <li>
                <Link to="/cgu" className="text-gray-400 hover:text-white transition-colors">
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
          </div>

          {/* Liens Rapides */}
          <div>
            <h3 className="font-bold text-lg mb-4">Produit</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/tarifs" className="text-gray-400 hover:text-white transition-colors">
                  Tarifs
                </Link>
              </li>
              <li>
                <a href="mailto:contact@planningcreche.fr" className="text-gray-400 hover:text-white transition-colors">
                  Contact & Support
                </a>
              </li>
              <li>
                <Link to="/login" className="text-gray-400 hover:text-white transition-colors">
                  Se connecter
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>© {new Date().getFullYear()} PlanningCrèche. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}

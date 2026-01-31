import { useState } from 'react'
import { Link } from 'react-router-dom'
import {Search, Mail, Phone, MapPin, Clock} from 'lucide-react'

type FAQItem = {
  question: string
  answer: string
  category: 'general' | 'technique' | 'tarifs' | 'securite'
}

const faqData: FAQItem[] = [
  {
    question: "Comment créer ma première micro-crèche ?",
    answer: "Après inscription et connexion, vous serez guidé par un assistant d'onboarding. Vous pourrez ensuite ajouter les informations de votre établissement (nom, adresse, capacité) depuis votre profil ou la page Micro-crèches.",
    category: 'general'
  },
  {
    question: "Puis-je gérer plusieurs micro-crèches avec un seul compte ?",
    answer: "Oui ! Notre solution est multi-sites. Vous pouvez créer et basculer entre plusieurs micro-crèches via le sélecteur dans la barre de navigation ou depuis votre profil.",
    category: 'general'
  },
  {
    question: "Comment ajouter des employés et enfants ?",
    answer: "Rendez-vous sur les pages Employés ou Enfants et cliquez sur le bouton « Ajouter ». Remplissez le formulaire avec les informations nécessaires (nom, rôle, horaires, etc.).",
    category: 'general'
  },
  {
    question: "Les données sont-elles sécurisées ?",
    answer: "Absolument. Toutes les données sont chiffrées en transit et au repos. Chaque employé ne voit que ses propres informations personnelles et documents. Les admins ont un accès contrôlé selon les permissions RBAC.",
    category: 'securite'
  },
  {
    question: "Puis-je exporter les plannings en PDF ?",
    answer: "Cette fonctionnalité est en cours de développement et sera disponible prochainement. Vous pourrez exporter et imprimer les plannings hebdomadaires et mensuels.",
    category: 'technique'
  },
  {
    question: "Comment fonctionne la facturation ?",
    answer: "Nous proposons trois formules (Starter, Pro, Premium) facturées mensuellement ou annuellement. Vous pouvez changer de formule à tout moment depuis votre espace compte.",
    category: 'tarifs'
  },
  {
    question: "Y a-t-il une période d'essai gratuite ?",
    answer: "Oui, nous offrons 14 jours d'essai gratuit sans engagement ni carte bancaire requise. Vous pouvez tester toutes les fonctionnalités de la formule Pro.",
    category: 'tarifs'
  },
  {
    question: "Comment contacter le support technique ?",
    answer: "Vous pouvez nous contacter par email à support@microcreche-planning.fr ou par téléphone au +33 1 23 45 67 89 du lundi au vendredi de 9h à 18h.",
    category: 'technique'
  }
]

const categories = [
  { id: 'all', label: 'Toutes' },
  { id: 'general', label: 'Général' },
  { id: 'technique', label: 'Technique' },
  { id: 'tarifs', label: 'Tarifs' },
  { id: 'securite', label: 'Sécurité' }
]

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const filteredFAQ = faqData.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.answer.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            MicroCrèche Planning
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/tarifs" className="text-gray-600 hover:text-blue-600 transition-colors">
              Tarifs
            </Link>
            <Link to="/login" className="text-gray-600 hover:text-blue-600 transition-colors">
              Connexion
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Inscription
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Centre d'aide & Support
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Trouvez rapidement des réponses à vos questions
          </p>

          {/* Barre de recherche */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher une question..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none text-lg"
            />
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Email</h3>
            <p className="text-gray-600 mb-3">Réponse sous 24h</p>
            <a href="mailto:support@microcreche-planning.fr" className="text-blue-600 hover:text-blue-700 font-medium">
              support@microcreche-planning.fr
            </a>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Phone className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Téléphone</h3>
            <p className="text-gray-600 mb-3">Lun-Ven 9h-18h</p>
            <a href="tel:+33123456789" className="text-blue-600 hover:text-blue-700 font-medium">
              +33 1 23 45 67 89
            </a>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Adresse</h3>
            <p className="text-gray-600 mb-3">Siège social</p>
            <p className="text-gray-700">
              123 Avenue de la République<br />
              75011 Paris, France
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Questions fréquentes
        </h2>

        {/* Filtres catégories */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl font-medium transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Liste FAQ */}
        <div className="space-y-4">
          {filteredFAQ.length > 0 ? (
            filteredFAQ.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4">{item.question}</span>
                  <span className="text-2xl text-gray-400">{openIndex === index ? '−' : '+'}</span>
                </button>
                {openIndex === index && (
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                    <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">Aucun résultat pour votre recherche.</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">MicroCrèche Planning</h3>
              <p className="text-gray-400">
                Solution moderne de gestion de planning pour micro-crèches
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produit</h4>
              <ul className="space-y-2">
                <li><Link to="/tarifs" className="text-gray-400 hover:text-white transition-colors">Tarifs</Link></li>
                <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Fonctionnalités</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Légal</h4>
              <ul className="space-y-2">
                <li><Link to="/cgu" className="text-gray-400 hover:text-white transition-colors">CGU</Link></li>
                <li><Link to="/cgv" className="text-gray-400 hover:text-white transition-colors">CGV</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  support@microcreche-planning.fr
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  +33 1 23 45 67 89
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MicroCrèche Planning. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

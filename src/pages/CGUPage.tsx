import { motion } from 'framer-motion'
import {FileText, ArrowLeft} from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CGUPage() {
  return (
    <div className="min-h-screen bg-[#F5F8FF] py-12">
      <div className="max-w-4xl mx-auto px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-[#1E63FF] hover:underline mb-8">
          <ArrowLeft className="w-4 h-4" />
          Retour à l'accueil
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-[#1E63FF] rounded-2xl flex items-center justify-center">
              <FileText className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#0B1220]">
                Conditions Générales d'Utilisation
              </h1>
              <p className="text-gray-600 mt-1">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
            </div>
          </div>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">1. Objet</h2>
              <p className="text-gray-700 leading-relaxed">
                Les présentes Conditions Générales d'Utilisation (CGU) régissent l'accès et l'utilisation de la plateforme de gestion de planning pour micro-crèches (ci-après "la Plateforme"). En accédant à la Plateforme, vous acceptez sans réserve les présentes CGU.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">2. Accès à la Plateforme</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                L'accès à la Plateforme nécessite la création d'un compte utilisateur. Vous vous engagez à :
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Fournir des informations exactes et à jour</li>
                <li>Maintenir la confidentialité de vos identifiants de connexion</li>
                <li>Informer immédiatement l'équipe en cas d'utilisation non autorisée de votre compte</li>
                <li>Ne pas partager votre compte avec des tiers</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">3. Utilisation du Service</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                La Plateforme permet la gestion des plannings d'employés et d'enfants dans les micro-crèches. Vous vous engagez à :
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Utiliser la Plateforme conformément à sa destination</li>
                <li>Ne pas perturber le fonctionnement normal de la Plateforme</li>
                <li>Respecter les droits de propriété intellectuelle</li>
                <li>Ne pas tenter d'accéder de manière non autorisée aux systèmes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">4. Responsabilités</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                <strong>Notre responsabilité :</strong> Nous nous efforçons de maintenir la Plateforme accessible 24h/24 et 7j/7, mais ne garantissons pas une disponibilité ininterrompue. Nous ne saurions être tenus responsables des interruptions de service dues à des causes indépendantes de notre volonté.
              </p>
              <p className="text-gray-700 leading-relaxed">
                <strong>Votre responsabilité :</strong> Vous êtes responsable de l'exactitude des données que vous saisissez sur la Plateforme et de leur utilisation conforme à la législation en vigueur.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">5. Données personnelles</h2>
              <p className="text-gray-700 leading-relaxed">
                Nous collectons et traitons vos données personnelles conformément à notre Politique de Confidentialité et au Règlement Général sur la Protection des Données (RGPD). Vos données sont stockées de manière sécurisée et ne sont jamais partagées avec des tiers sans votre consentement explicite.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">6. Propriété intellectuelle</h2>
              <p className="text-gray-700 leading-relaxed">
                Tous les éléments de la Plateforme (design, code, contenu, logos) sont protégés par les droits de propriété intellectuelle. Toute reproduction, représentation ou utilisation non autorisée est strictement interdite.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">7. Modification des CGU</h2>
              <p className="text-gray-700 leading-relaxed">
                Nous nous réservons le droit de modifier les présentes CGU à tout moment. Les utilisateurs seront informés de toute modification substantielle par email ou via une notification sur la Plateforme.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">8. Résiliation</h2>
              <p className="text-gray-700 leading-relaxed">
                Vous pouvez résilier votre compte à tout moment depuis les paramètres de votre profil. Nous nous réservons le droit de suspendre ou résilier votre accès en cas de non-respect des présentes CGU.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">9. Droit applicable et juridiction</h2>
              <p className="text-gray-700 leading-relaxed">
                Les présentes CGU sont régies par le droit français. En cas de litige, et après échec de toute tentative de recherche d'une solution amiable, compétence est attribuée aux tribunaux français.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">10. Contact</h2>
              <p className="text-gray-700 leading-relaxed">
                Pour toute question concernant les présentes CGU, vous pouvez nous contacter à :
              </p>
              <div className="mt-4 p-4 bg-[#F5F8FF] rounded-xl">
                <p className="font-medium text-[#0B1220]">Email : contact@microcreche-planning.fr</p>
                <p className="text-gray-600 mt-1">Adresse : 123 Avenue de la République, 75011 Paris, France</p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
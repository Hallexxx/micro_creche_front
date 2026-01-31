import { motion } from 'framer-motion'
import {ShoppingCart, ArrowLeft} from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CGVPage() {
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
              <ShoppingCart className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#0B1220]">
                Conditions Générales de Vente
              </h1>
              <p className="text-gray-600 mt-1">Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}</p>
            </div>
          </div>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">1. Objet</h2>
              <p className="text-gray-700 leading-relaxed">
                Les présentes Conditions Générales de Vente (CGV) régissent la vente des abonnements à la plateforme de gestion de planning pour micro-crèches. Toute souscription à un abonnement implique l'acceptation sans réserve des présentes CGV.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">2. Offres et Tarifs</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Nous proposons plusieurs formules d'abonnement adaptées à vos besoins :
              </p>
              <div className="space-y-4">
                <div className="p-4 bg-[#F5F8FF] rounded-xl">
                  <h3 className="font-bold text-[#0B1220] mb-2">Starter - 29€/mois</h3>
                  <p className="text-gray-700">1 micro-crèche, jusqu'à 10 employés et 15 enfants</p>
                </div>
                <div className="p-4 bg-[#F5F8FF] rounded-xl">
                  <h3 className="font-bold text-[#0B1220] mb-2">Pro - 79€/mois ou 790€/an</h3>
                  <p className="text-gray-700">Jusqu'à 3 micro-crèches, employés et enfants illimités</p>
                </div>
                <div className="p-4 bg-[#F5F8FF] rounded-xl">
                  <h3 className="font-bold text-[#0B1220] mb-2">Premium - 1 490€/an</h3>
                  <p className="text-gray-700">Micro-crèches illimitées, support prioritaire, formations incluses</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mt-4">
                Les tarifs sont indiqués en euros TTC. Nous nous réservons le droit de modifier nos tarifs à tout moment, mais les abonnements en cours ne seront pas affectés pendant leur durée d'engagement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">3. Paiement</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Le paiement s'effectue :
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Par carte bancaire (Visa, Mastercard, American Express)</li>
                <li>Par prélèvement SEPA pour les abonnements mensuels</li>
                <li>Par virement bancaire pour les abonnements annuels sur demande</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                Le paiement est exigible immédiatement à la souscription. Pour les abonnements mensuels, le renouvellement automatique s'effectue à la date anniversaire de la souscription.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">4. Durée et Renouvellement</h2>
              <p className="text-gray-700 leading-relaxed">
                <strong>Abonnements mensuels :</strong> Durée d'un mois renouvelable automatiquement. Résiliable à tout moment avec effet au terme du mois en cours.
              </p>
              <p className="text-gray-700 leading-relaxed mt-3">
                <strong>Abonnements annuels :</strong> Durée d'un an avec engagement ferme. Renouvelable automatiquement sauf résiliation 30 jours avant l'échéance.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">5. Résiliation</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Vous pouvez résilier votre abonnement à tout moment depuis votre espace client. Les conditions de résiliation sont les suivantes :
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li><strong>Abonnement mensuel :</strong> Résiliation effective à la fin du mois en cours, sans pénalité</li>
                <li><strong>Abonnement annuel :</strong> Aucun remboursement au prorata en cas de résiliation anticipée</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">6. Droit de rétractation</h2>
              <p className="text-gray-700 leading-relaxed">
                Conformément à l'article L221-28 du Code de la consommation, vous disposez d'un délai de 14 jours à compter de la souscription pour exercer votre droit de rétractation sans avoir à justifier de motifs ni à payer de pénalités. Le remboursement sera effectué dans un délai de 14 jours suivant la notification de rétractation.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">7. Garanties et Responsabilités</h2>
              <p className="text-gray-700 leading-relaxed">
                Nous garantissons la conformité du service aux fonctionnalités décrites. Nous nous engageons à maintenir une disponibilité du service de 99% sur une base mensuelle. En cas de non-conformité, vous pouvez demander la résiliation de votre abonnement avec remboursement au prorata temporis.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">8. Support et Assistance</h2>
              <div className="space-y-3 text-gray-700">
                <p><strong>Formule Starter :</strong> Support par email sous 48h ouvrées</p>
                <p><strong>Formule Pro :</strong> Support prioritaire sous 24h + accès à la documentation avancée</p>
                <p><strong>Formule Premium :</strong> Support téléphonique + chat en direct + formations personnalisées</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">9. Données et Confidentialité</h2>
              <p className="text-gray-700 leading-relaxed">
                Vos données restent votre propriété. En cas de résiliation, vous disposez d'un délai de 30 jours pour exporter vos données avant leur suppression définitive de nos serveurs. Nous garantissons la confidentialité et la sécurité de vos données conformément au RGPD.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">10. Litiges</h2>
              <p className="text-gray-700 leading-relaxed">
                En cas de litige, nous nous engageons à rechercher une solution amiable avant toute action judiciaire. À défaut d'accord amiable, le litige sera porté devant les tribunaux compétents français.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#0B1220] mb-4">11. Contact</h2>
              <div className="p-4 bg-[#F5F8FF] rounded-xl">
                <p className="font-medium text-[#0B1220]">Service Commercial</p>
                <p className="text-gray-600 mt-1">Email : commercial@microcreche-planning.fr</p>
                <p className="text-gray-600">Téléphone : 01 23 45 67 89</p>
                <p className="text-gray-600 mt-2">Adresse : 123 Avenue de la République, 75011 Paris, France</p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
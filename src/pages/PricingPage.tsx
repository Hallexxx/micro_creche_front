import { useState } from 'react'
import { motion } from 'framer-motion'
import {Check, Sparkles, Users, Baby, Calendar, FileText, Shield, Headphones, Zap, ArrowRight} from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly')

  const plans = [
    {
      name: 'Starter',
      description: 'Parfait pour débuter',
      monthlyPrice: 29,
      yearlyPrice: 290,
      popular: false,
      features: [
        '1 micro-crèche',
        "Jusqu'à 10 employés",
        "Jusqu'à 15 enfants",
        'Planning hebdomadaire',
        'Export PDF',
        'Support email (48h)',
        'Notifications basiques'
      ],
      cta: 'Commencer gratuitement',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Pro',
      description: 'Le plus populaire',
      monthlyPrice: 79,
      yearlyPrice: 790,
      popular: true,
      features: [
        "Jusqu'à 3 micro-crèches",
        'Employés illimités',
        'Enfants illimités',
        'Planning mensuel + vues avancées',
        'Export PDF + Excel + iCal',
        'Support prioritaire (24h)',
        'Notifications avancées + SMS',
        'Gestion documents',
        'Multi-utilisateurs',
        'Statistiques détaillées'
      ],
      cta: 'Essayer 14 jours gratuits',
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Premium',
      description: 'Pour les réseaux',
      monthlyPrice: null,
      yearlyPrice: 1490,
      popular: false,
      features: [
        'Micro-crèches illimitées',
        'Tout illimité',
        'API complète',
        'Support téléphonique prioritaire',
        'Formations personnalisées',
        'Onboarding dédié',
        'Gestionnaire de compte',
        'SLA 99.9%',
        'Sauvegarde quotidienne',
        'Conformité RGPD renforcée',
        'White-label (option)'
      ],
      cta: 'Contactez-nous',
      color: 'from-orange-500 to-red-500'
    }
  ]

  const benefits = [
    {
      icon: Zap,
      title: 'Gain de temps considérable',
      description: 'Automatisez la création des plannings et réduisez le temps administratif de 80%'
    },
    {
      icon: Calendar,
      title: 'Centralisation totale',
      description: 'Tous vos plannings, documents et données au même endroit, accessible 24/7'
    },
    {
      icon: Shield,
      title: 'Conformité garantie',
      description: 'Respect du RGPD, des normes PMI et de la réglementation petite enfance'
    },
    {
      icon: Users,
      title: 'Collaboration simplifiée',
      description: 'Employés et parents informés en temps réel, moins de quiproquos'
    },
    {
      icon: FileText,
      title: 'Traçabilité complète',
      description: 'Historique et audit de toutes les modifications, preuves en cas de contrôle'
    },
    {
      icon: Headphones,
      title: 'Support réactif',
      description: 'Une équipe dédiée qui connaît les enjeux des micro-crèches'
    }
  ]

  const faqs = [
    {
      q: 'Puis-je changer de formule à tout moment ?',
      a: "Oui, vous pouvez upgrader ou downgrader votre formule à tout moment. Les changements sont effectifs immédiatement et facturés au prorata."
    },
    {
      q: "Que se passe-t-il si je dépasse les limites de mon plan ?",
      a: "Vous recevrez une notification et pourrez soit passer à la formule supérieure, soit supprimer des données. Aucune interruption de service."
    },
    {
      q: 'Les données sont-elles sécurisées ?',
      a: 'Absolument. Nous utilisons un chiffrement AES-256, des serveurs en France, des sauvegardes quotidiennes et sommes conformes RGPD.'
    },
    {
      q: "Y a-t-il des frais cachés ?",
      a: "Non, aucun. Le prix affiché est le prix final TTC. Pas de frais de setup, pas de frais par utilisateur supplémentaire dans votre plan."
    },
    {
      q: 'Puis-je obtenir une démo avant de souscrire ?',
      a: 'Bien sûr ! Contactez-nous pour planifier une démo personnalisée de 30 minutes avec un expert.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5F8FF] to-white">
      {/* Hero */}
      <section className="pt-20 pb-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-[#1E63FF]/20 mb-6"
          >
            <Sparkles className="w-4 h-4 text-[#1E63FF]" />
            <span className="text-sm font-medium text-[#1E63FF]">14 jours d'essai gratuit</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0B1220] mb-6"
          >
            Choisissez votre plan
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto mb-8"
          >
            Des tarifs transparents adaptés à la taille de votre structure. Changez de formule à tout moment.
          </motion.p>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-4 bg-white rounded-2xl p-2 border border-gray-200"
          >
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                billingPeriod === 'monthly'
                  ? 'bg-[#1E63FF] text-white shadow-lg'
                  : 'text-gray-600 hover:text-[#0B1220]'
              }`}
            >
              Mensuel
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-3 rounded-xl font-medium transition-all relative ${
                billingPeriod === 'yearly'
                  ? 'bg-[#1E63FF] text-white shadow-lg'
                  : 'text-gray-600 hover:text-[#0B1220]'
              }`}
            >
              Annuel
              <span className="absolute -top-2 -right-2 px-2 py-0.5 bg-green-500 text-white text-xs rounded-full">
                -17%
              </span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-3xl border-2 overflow-hidden ${
                  plan.popular ? 'border-[#1E63FF] shadow-2xl scale-105' : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${plan.color}`} />
                )}

                <div className="p-8">
                  {plan.popular && (
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1E63FF] text-white text-xs font-bold rounded-full mb-4">
                      <Sparkles className="w-3 h-3" />
                      LE PLUS POPULAIRE
                    </div>
                  )}

                  <h3 className="text-2xl font-bold text-[#0B1220] mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>

                  <div className="mb-6">
                    {billingPeriod === 'monthly' && plan.monthlyPrice && (
                      <div>
                        <span className="text-5xl font-bold text-[#0B1220]">{plan.monthlyPrice}€</span>
                        <span className="text-gray-600 ml-2">/mois</span>
                      </div>
                    )}
                    {billingPeriod === 'yearly' && (
                      <div>
                        <span className="text-5xl font-bold text-[#0B1220]">{plan.yearlyPrice}€</span>
                        <span className="text-gray-600 ml-2">/an</span>
                        {plan.monthlyPrice && (
                          <div className="text-sm text-gray-500 mt-1">
                            Soit {Math.round(plan.yearlyPrice / 12)}€/mois
                          </div>
                        )}
                      </div>
                    )}
                    {!plan.monthlyPrice && billingPeriod === 'monthly' && (
                      <div className="text-2xl font-bold text-[#0B1220]">Sur devis</div>
                    )}
                  </div>

                  <Link
                    to="/register"
                    className={`block w-full py-4 px-6 rounded-2xl font-bold text-center transition-all group ${
                      plan.popular
                        ? 'bg-[#1E63FF] text-white hover:bg-[#1557E5] shadow-lg hover:shadow-xl'
                        : 'bg-[#F5F8FF] text-[#1E63FF] hover:bg-[#1E63FF] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center justify-center gap-2">
                      {plan.cta}
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>

                  <div className="mt-8 space-y-4">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-green-600" />
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B1220] mb-4">
              Pourquoi choisir notre plateforme ?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Rejoignez des centaines de micro-crèches qui ont simplifié leur gestion quotidienne
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-[#F5F8FF] border border-[#1E63FF]/10 hover:border-[#1E63FF]/30 transition-all group"
              >
                <div className="w-12 h-12 bg-[#1E63FF] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#0B1220] mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B1220] mb-4">
              Questions fréquentes
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl border border-gray-200 p-6"
              >
                <h3 className="text-lg font-bold text-[#0B1220] mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-[#1E63FF] to-[#6EA8FF] rounded-3xl p-12 text-center text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Prêt à simplifier votre gestion ?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Essayez gratuitement pendant 14 jours, sans carte bancaire
            </p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#1E63FF] rounded-2xl font-bold hover:shadow-xl transition-all"
            >
              Commencer maintenant
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
import React from 'react';
import { ArrowRight, Globe2, ShieldCheck, Scale, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BackButton } from '../components/ui/BackButton';
import { SEO } from '../components/common/SEO';

export const AfricaPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 text-[#0B1B3D]">
      <SEO
        title="Solutions numériques en Afrique"
        description="Alkeb.lab accompagne les entreprises, organisations et professionnels africains avec des solutions LegalTech, informatiques, web et de cybersécurité."
        canonicalPath="/solutions-numeriques-afrique"
        keywords="solutions numériques Afrique, entreprise informatique Afrique, LegalTech Afrique, cybersécurité Afrique, développement web Afrique"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Solutions numériques pour les entreprises africaines',
          description: 'Accompagnement digital, développement web et mobile, LegalTech et cybersécurité pour les organisations africaines.',
          provider: {
            '@type': 'Organization',
            name: 'Alkeb.lab',
            url: 'https://alkeb-lab.site'
          },
          areaServed: 'Afrique'
        }}
      />
      <div className="max-w-5xl mx-auto space-y-10">
        <BackButton to="/" label="Retour à l'accueil" />

        <header className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#059669]">
            <Globe2 className="h-4 w-4" />
            Sénégal & Afrique
          </div>
          <h1 className="max-w-4xl font-display text-4xl font-extrabold tracking-tight text-[#0B1B3D] sm:text-5xl">
            Solutions numériques pour les entreprises africaines
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-slate-600">
            Depuis Pikine au Sénégal, Alkeb.lab accompagne les organisations qui souhaitent moderniser leurs outils,
            sécuriser leurs applications et digitaliser leurs processus. Notre ambition est de proposer des prestations
            utiles aux entreprises et institutions du Sénégal et du reste de l’Afrique.
          </p>
        </header>

        <section className="grid gap-5 md:grid-cols-2">
          {[
            {
              icon: Scale,
              title: 'LegalTech',
              text: 'Outils de gestion documentaire, suivi des dossiers et automatisation des circuits organisationnels pour les professionnels du droit.'
            },
            {
              icon: ShieldCheck,
              title: 'Cybersécurité',
              text: 'Évaluations de sécurité autorisées, revue de configuration et accompagnement à la remédiation des vulnérabilités.'
            },
            {
              icon: Code2,
              title: 'Développement numérique',
              text: 'Sites web, applications mobiles, plateformes métier et logiciels sur mesure adaptés aux besoins opérationnels.'
            },
            {
              icon: Globe2,
              title: 'Transformation numérique',
              text: 'Cadrage des besoins, architecture des solutions, intégration des outils et accompagnement des équipes.'
            }
          ].map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <Icon className="h-6 w-6 text-[#10B981]" />
              <h2 className="mt-4 text-lg font-bold">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </article>
          ))}
        </section>

        <section className="rounded-3xl bg-[#0B1B3D] p-7 text-white sm:p-10">
          <h2 className="text-2xl font-bold">Concevoir une solution adaptée au contexte africain</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">
            Les contraintes de connectivité, d’intégration, de langue et d’organisation doivent être prises en compte dès
            le cadrage. Chaque projet est étudié selon ses utilisateurs, ses contraintes légales et ses objectifs opérationnels.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-5 py-3 text-sm font-bold text-[#04231A] transition-colors hover:bg-[#059669]"
          >
            Présenter votre projet
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  );
};

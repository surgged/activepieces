import { t } from 'i18next';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  Mail,
  Plug,
  ShieldCheck,
  Sparkles,
  Webhook,
  Workflow,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { Button } from '@/components/ui/button';

function LandingPage() {
  const features = [
    {
      icon: Workflow,
      title: t('Visual flow builder'),
      description: t(
        'Drag, drop and connect steps. Branch, loop and test every step as you build.',
      ),
    },
    {
      icon: Plug,
      title: t('400+ integrations'),
      description: t(
        'Plug into the tools your team already uses, or call any API with a few clicks.',
      ),
    },
    {
      icon: Bot,
      title: t('AI agents & MCP'),
      description: t(
        'Give agents tools and context, and expose your flows to any MCP client.',
      ),
    },
    {
      icon: Zap,
      title: t('Triggers that never sleep'),
      description: t(
        'Webhooks, schedules and app events start your automations the moment they matter.',
      ),
    },
    {
      icon: ShieldCheck,
      title: t('Secure by default'),
      description: t(
        'Encrypted connections, roles and permissions, and a full audit of every run.',
      ),
    },
    {
      icon: Clock,
      title: t('Reliable runs'),
      description: t(
        'Every run is recorded, replayable and retried, so nothing falls through the cracks.',
      ),
    },
  ];

  const steps = [
    { icon: Webhook, label: t('New lead arrives'), tag: t('Trigger') },
    { icon: Sparkles, label: t('AI qualifies the lead'), tag: t('AI') },
    { icon: Mail, label: t('Send a personal reply'), tag: t('Action') },
  ];

  const highlights = [
    t('No credit card required'),
    t('Self-host or cloud'),
    t('Open source core'),
  ];

  return (
    <div className="min-h-screen bg-gray-1 text-gray-12">
      <header className="sticky top-0 z-20 border-b border-gray-6 bg-gray-1">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-9 text-on-accent">
              <Workflow className="h-4 w-4" />
            </span>
            <span>{t('Automations')}</span>
          </div>
          <nav className="flex items-center gap-3">
            <Button asChild variant="ghost">
              <Link to="/sign-in">{t('Log in')}</Link>
            </Button>
            <Button asChild>
              <Link to="/sign-up">{t('Get started')}</Link>
            </Button>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(var(--gray-6) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-gray-1 to-transparent" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div className="flex flex-col items-start gap-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-gray-6 bg-gray-2 px-3.5 py-1.5 text-xs font-medium uppercase tracking-widest text-gray-11">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent-9" />
              {t('AI-first workflow automation')}
            </span>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {t('Automate the busy work.')}
              <br />
              <span className="bg-gradient-to-r from-accent-9 to-accent-11 bg-clip-text text-transparent">
                {t('Ship workflows, not tickets.')}
              </span>
            </h1>
            <p className="max-w-lg text-lg leading-relaxed text-gray-11">
              {t(
                'Connect your apps, add AI agents and run reliable workflows in minutes. No code required, full control when you want it.',
              )}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link to="/sign-up">
                  {t('Get started')}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/sign-in">{t('Log in')}</Link>
              </Button>
            </div>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-11">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-accent-10" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-accent-3 blur-2xl" />
            <div className="relative flex flex-col gap-3 rounded-2xl border border-gray-6 bg-gray-2 p-6 shadow-lg">
              {steps.map((step, index) => (
                <div key={step.label} className="flex flex-col items-center">
                  <div className="flex w-full items-center gap-4 rounded-xl border border-gray-6 bg-gray-1 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-3 text-accent-11">
                      <step.icon className="h-5 w-5" />
                    </span>
                    <div className="flex-1 text-sm font-medium">
                      {step.label}
                    </div>
                    <span className="rounded-full bg-gray-3 px-2.5 py-0.5 text-xs text-gray-11">
                      {step.tag}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="h-5 w-px bg-gray-8" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 flex flex-col items-center gap-3 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t('Everything you need to automate')}
          </h2>
          <p className="max-w-xl text-gray-11">
            {t('One platform to build, run and monitor every workflow.')}
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-gray-6 bg-gray-2 p-6 transition-colors hover:bg-gray-3"
            >
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-3 text-accent-11">
                <feature.icon className="h-5 w-5" />
              </span>
              <h3 className="mb-2 font-semibold">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-gray-11">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="flex flex-col items-center gap-6 rounded-2xl bg-gray-12 px-6 py-14 text-center text-gray-1">
          <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            {t('Ready to put your work on autopilot?')}
          </h2>
          <Button asChild size="lg">
            <Link to="/sign-up">
              {t('Get started')}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-gray-6 py-8 text-center text-sm text-gray-11">
        <Link to="/sign-in" className="hover:text-gray-12">
          {t('Log in')}
        </Link>
      </footer>
    </div>
  );
}

export { LandingPage };

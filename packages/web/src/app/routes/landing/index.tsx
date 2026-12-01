import { t } from 'i18next';
import { Link } from 'react-router-dom';

import { Button } from '@/components/ui/button';

function LandingPage() {
  const features = [
    {
      title: t('Build visually'),
      description: t(
        'Connect apps and automate work with a drag-and-drop flow builder.',
      ),
    },
    {
      title: t('400+ integrations'),
      description: t('Plug into the tools your team already uses.'),
    },
    {
      title: t('AI-ready'),
      description: t('Add AI agents and MCP tools to any workflow.'),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-1">
      <header className="flex items-center justify-end px-6 py-4 border-b">
        <Button asChild variant="outline">
          <Link to="/sign-in">{t('Log in')}</Link>
        </Button>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 gap-8">
        <h1 className="text-5xl font-bold tracking-tight max-w-3xl">
          {t('Automate your work, without limits')}
        </h1>
        <p className="text-lg text-gray-11 max-w-xl">
          {t(
            'Build powerful workflows across all your apps and let AI do the busy work.',
          )}
        </p>
        <Button asChild size="lg">
          <Link to="/sign-in">{t('Get started')}</Link>
        </Button>
        <div className="grid gap-6 sm:grid-cols-3 max-w-4xl pt-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border p-6 text-left"
            >
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-11">{feature.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export { LandingPage };

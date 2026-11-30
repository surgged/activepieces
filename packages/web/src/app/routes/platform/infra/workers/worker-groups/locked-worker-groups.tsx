import { SalesLinkLocationInWebApp } from '@activepieces/shared';
import { t } from 'i18next';
import { Gem, Server } from 'lucide-react';

import {
  AdminPage,
  AdminPageHeader,
  adminPageResources,
  adminSurface,
} from '@/app/components/admin';
import { sampleData } from '@/app/routes/platform/sample-data';
import { Badge } from '@/components/ui/badge';
import { SelfServeTrialSalesLink } from '@/features/billing';
import { WorkerGroupsLockReason } from '@/features/platform-admin';
import { flagsHooks } from '@/hooks/flags-hooks';
import { cn } from '@/lib/utils';

import { GroupCards } from './group-cards';
import { SearchBox, modelSentence } from './parts';

export function LockedWorkerGroups({
  reason,
}: {
  reason: WorkerGroupsLockReason;
}) {
  const branding = flagsHooks.useWebsiteBranding();
  const copy = lockCopy({ reason, brandName: branding.websiteName });

  return (
    <AdminPage className="max-w-6xl">
      <AdminPageHeader
        title={t('Worker groups')}
        description={modelSentence()}
        resources={adminPageResources.workerGroups}
      />
      <div
        data-testid="worker-groups-locked"
        className={cn(adminSurface.card, '@container shrink-0 p-5')}
      >
        <div className="flex flex-col gap-4 @3xl:flex-row @3xl:items-center @3xl:gap-8">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <h2 className="text-base font-semibold tracking-tight text-gray-12">
                {copy.title}
              </h2>
              {reason === WorkerGroupsLockReason.CLOUD ? (
                <Badge variant="secondary">
                  <Server />
                  {t('Self-hosted')}
                </Badge>
              ) : (
                <Badge variant="info">
                  <Gem />
                  {t('Enterprise plan')}
                </Badge>
              )}
            </div>
            <p className="text-sm text-gray-11">{copy.description}</p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <SelfServeTrialSalesLink
              locationInWebApp={SalesLinkLocationInWebApp.LOCKED_FEATURE}
              variant="default"
              featureKey="DEDICATED_WORKERS"
            />
          </div>
        </div>
      </div>
      <div
        inert
        className="flex flex-col gap-6 opacity-50 grayscale mask-b-from-40%"
      >
        <SearchBox
          value=""
          onChange={() => undefined}
          placeholder={t('Where does a project or flow run?')}
        />
        <GroupCards
          overview={sampleData.workerGroupsOverview()}
          onOpen={() => undefined}
          onAdd={() => undefined}
        />
      </div>
    </AdminPage>
  );
}

function lockCopy({
  reason,
  brandName,
}: {
  reason: WorkerGroupsLockReason;
  brandName: string;
}): LockCopy {
  switch (reason) {
    case WorkerGroupsLockReason.CLOUD:
      return {
        title: t('Worker groups run on your own servers'),
        description: t(
          'Available on self-hosted {brandName}. Talk to sales to set it up.',
          { brandName },
        ),
      };
    case WorkerGroupsLockReason.COMMUNITY:
      return {
        title: t('Worker groups need the Enterprise edition'),
        description: t(
          'Switch your {brandName} to the Enterprise edition to use them.',
          { brandName },
        ),
      };
    case WorkerGroupsLockReason.NOT_IN_PLAN:
      return {
        title: t('Your plan doesn’t include worker groups'),
        description: t(
          'Talk to sales to add them to your plan, then follow the setup guide to start your first group.',
        ),
      };
  }
}

type LockCopy = {
  title: string;
  description: string;
};

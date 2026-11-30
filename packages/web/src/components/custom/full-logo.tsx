import { brandUtils, DEFAULT_BRAND_LOGOS } from '@activepieces/shared';

import { flagsHooks } from '@/hooks/flags-hooks';
import { cn } from '@/lib/utils';

import { BrandWordmark } from './brand-wordmark';

const FullLogo = ({ className }: { className?: string }) => {
  const branding = flagsHooks.useWebsiteBranding();
  const logoUrl = branding?.logos?.fullLogoUrl;
  const isDefaultLogo =
    !logoUrl ||
    logoUrl === DEFAULT_BRAND_LOGOS.fullLogoUrl ||
    brandUtils.isLegacyActivepiecesBrandLogo(logoUrl);

  return (
    <div className={cn('h-[60px]', className)}>
      {isDefaultLogo && <BrandWordmark name={branding.websiteName} />}
      {!isDefaultLogo && logoUrl && (
        <img className="h-full" src={logoUrl} alt={branding.websiteName} />
      )}
    </div>
  );
};
FullLogo.displayName = 'FullLogo';
export { FullLogo };

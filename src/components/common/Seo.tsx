import { useLocation } from 'react-router';
import { gymConfig } from '@/config/gym.config';

interface SeoProps {
  /** Page title without the brand suffix. Omit on the home page. */
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
}

/**
 * Per-page metadata. React 19 hoists these tags into <head> automatically.
 * Note: link-preview crawlers that do not run JavaScript only see the static
 * tags in index.html; add pre-rendering at deployment if that matters.
 */
export function Seo({ title, description, image, noIndex }: SeoProps) {
  const { pathname } = useLocation();
  const { seo } = gymConfig;
  const fullTitle = title ? seo.titleTemplate.replace('%s', title) : seo.defaultTitle;
  const desc = description ?? seo.defaultDescription;
  const url = `${seo.siteUrl}${pathname}`;
  const ogImage = new URL(image ?? seo.ogImage, seo.siteUrl).toString();

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      {(noIndex || seo.noIndex) && <meta name="robots" content="noindex" />}
      <meta property="og:site_name" content={gymConfig.brand.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />
    </>
  );
}

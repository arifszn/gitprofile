import { useEffect, useState } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { INVALID_CONFIG_ERROR } from '../constants/errors';
import '../assets/index.css';
import { getSanitizedConfig, setupHotjar } from '../utils';
import { SanitizedConfig } from '../interfaces/sanitized-config';
import ErrorPage from './error-page';
import HeadTagEditor from './head-tag-editor';
import Homepage from './homepage';

/**
 * Renders the site from the config alone. Nothing is fetched from the GitHub
 * API, so the page shows at once and cannot hit GitHub's rate limit.
 *
 * @param {Object} config - the configuration object
 * @return {JSX.Element} the rendered page
 */
const GitProfile = ({ config }: { config: Config }) => {
  const [sanitizedConfig] = useState<SanitizedConfig | Record<string, never>>(
    getSanitizedConfig(config),
  );
  const isValid = Object.keys(sanitizedConfig).length !== 0;

  useEffect(() => {
    if (isValid) {
      setupHotjar((sanitizedConfig as SanitizedConfig).hotjar);
    }
  }, [isValid, sanitizedConfig]);

  if (!isValid) {
    return (
      <ErrorPage
        status={INVALID_CONFIG_ERROR.status}
        title={INVALID_CONFIG_ERROR.title}
        subTitle={INVALID_CONFIG_ERROR.subTitle}
      />
    );
  }

  const site = sanitizedConfig as SanitizedConfig;

  return (
    <HelmetProvider>
      <HeadTagEditor
        googleAnalyticsId={site.googleAnalytics.id}
        appliedTheme="light"
      />
      <Homepage config={site} />
    </HelmetProvider>
  );
};

export default GitProfile;

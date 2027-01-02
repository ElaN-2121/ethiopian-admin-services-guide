import { useTranslation } from 'react-i18next';
import { AppShell } from '../layout/AppShell.jsx';
import { Breadcrumb } from '../layout/Breadcrumb.jsx';
import { Card } from './Card.jsx';
import { Chip } from './Chip.jsx';

/**
 * Temporary placeholder rendered inside the real AppShell so every mockup route
 * can be inspected with working navigation, sidebar, language toggle, and footer.
 */
export function PlaceholderPage({ titleKey, path, area }) {
  const { t } = useTranslation();
  const title = t(titleKey);

  return (
    <AppShell area={area}>
      <div className={area ? undefined : 'wrap'} style={{ paddingBottom: 32 }}>
        {path !== '/' && (
          <Breadcrumb
            items={[
              { label: t('nav.home'), to: '/' },
              { label: title },
            ]}
          />
        )}
        <Card className="pg-enter" style={path === '/' ? { marginTop: 24 } : undefined}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <h1>{title}</h1>
            <Chip variant="warn">{t('common.draftBadge')}</Chip>
          </div>
          <p className="wp-note">
            {t('common.placeholderNote')} <code>{path}</code>
          </p>
        </Card>
      </div>
    </AppShell>
  );
}

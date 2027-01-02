import { useState } from 'react';
import {
  ArrowRight,
  BookUser,
  Briefcase,
  CircleCheck,
  Eye,
  EyeOff,
  FileText,
  Flag,
  Info,
  Search,
  ShieldCheck,
  Tag,
  Trash2,
  TriangleAlert,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Divider, EthiopiaMap, PinLogo } from '../components/brand/index.js';
import { AppShell, Breadcrumb, SiteHeader } from '../components/layout/index.js';
import {
  Accordion,
  Button,
  Card,
  Chip,
  Field,
  Input,
  ProgressBar,
  Segmented,
  Select,
  Skeleton,
  Table,
  Textarea,
  Toast,
  ToastProvider,
  useToast,
} from '../components/ui/index.js';
import { staggerStyle, useCountUp, useReveal } from './motion.js';
import './styleguide.css';

const SWATCHES = [
  { name: 'Navy', token: '--navy', value: '#0F1E3F' },
  { name: 'Navy 2', token: '--navy2', value: '#1C2F58' },
  { name: 'Sand', token: '--sand', value: '#CFAA7F' },
  { name: 'Gold', token: '--gold', value: '#8A6A3F' },
  { name: 'Page White', token: '--bg', value: '#FFFFFF' },
  { name: 'Ink', token: '--ink', value: '#1B2740' },
  { name: 'Muted', token: '--muted', value: '#56627A' },
  { name: 'Line', token: '--line', value: '#E3DCCF' },
  { name: 'OK', token: '--ok', value: '#1F7A4D' },
  { name: 'OK Surface', token: '--ok-bg', value: '#DFF3E8' },
  { name: 'Warning', token: '--warn', value: '#9A5B00' },
  { name: 'Warn Surface', token: '--warn-bg', value: '#FFF1D6' },
  { name: 'Demo Surface', token: '--demo-bg', value: '#E4E9F5' },
  { name: 'Danger', token: '--danger', value: '#B3261E' },
];

const DEMO_ROWS = [
  { id: 1, item: 'Sample item A', category: 'Travel documents', status: 'ok', amount: 'Demo' },
  { id: 2, item: 'Sample item B', category: 'Civil registration', status: 'warn', amount: 'Demo' },
  { id: 3, item: 'Sample item C', category: 'Business and trade', status: 'demo', amount: 'Demo' },
];

const CHECKLIST_ITEMS = [
  'Sample document 1',
  'Sample document 2',
  'Sample document 3',
];

const DEMO_USER = {
  name: 'Nahom N.',
  email: 'nahom@example.com',
  role: 'admin',
};

function ToastDemoButtons() {
  const { notify } = useToast();

  return (
    <div className="wp-sg__row">
      <Button
        size="sm"
        variant="ghost"
        onClick={() => notify({ variant: 'info', title: 'Info', message: 'Saved locally.' })}
      >
        Trigger info
      </Button>
      <Button
        size="sm"
        onClick={() =>
          notify({ variant: 'ok', title: 'Ready', message: 'Checklist updated.' })
        }
      >
        Trigger ok
      </Button>
      <Button
        size="sm"
        variant="gold"
        onClick={() =>
          notify({ variant: 'warn', title: 'Draft', message: 'Verify details with the office.' })
        }
      >
        Trigger warn
      </Button>
      <Button
        size="sm"
        variant="danger"
        onClick={() =>
          notify({ variant: 'error', title: 'Error', message: 'Please check the highlighted field.' })
        }
      >
        Trigger error
      </Button>
    </div>
  );
}

function CountUpStats() {
  const guidedCount = useCountUp(5, { duration: 900 });
  const soonCount = useCountUp(7, { duration: 1100 });
  const sourceCount = useCountUp(100, { duration: 1300 });

  return (
    <div className="wp-sg__row" style={{ gap: 24, marginBottom: 10 }}>
      <div>
        <div className="wp-sg__stat">{guidedCount}</div>
        <span className="wp-note">services</span>
      </div>
      <div>
        <div className="wp-sg__stat">{soonCount}</div>
        <span className="wp-note">soon</span>
      </div>
      <div>
        <div className="wp-sg__stat">{sourceCount}%</div>
        <span className="wp-note">sourced</span>
      </div>
    </div>
  );
}

function StyleguideContent() {
  const { t } = useTranslation();
  const [segment, setSegment] = useState('en');
  const [showPw, setShowPw] = useState(false);
  const [checked, setChecked] = useState([true, false, false]);
  const [countKey, setCountKey] = useState(0);
  const reveal = useReveal();

  const readyCount = checked.filter(Boolean).length;

  const toggleCheck = (index) => {
    setChecked((prev) => prev.map((val, i) => (i === index ? !val : val)));
  };

  return (
    <div className="wrap wp-sg">
      <Breadcrumb
        items={[
          { label: t('nav.home'), to: '/' },
          { label: t('routes.styleguide') },
        ]}
      />

      <section className="wp-sg__hero pg-enter">
        <div>
          <Chip variant="glass">WayPoint ET · Run 02</Chip>
          <h1>{t('routes.styleguide')}</h1>
          <p>
            Visual reference for every design token, brand mark, UI primitive, layout shell, and
            reduced-motion hook copied from the WayPoint ET mockup.
          </p>
        </div>
        <PinLogo variant="sand" size={56} title="WayPoint ET sand pin logo" />
      </section>

      {/* Palette */}
      <Card as="section" className="wp-sg__section">
        <h2>Colour tokens</h2>
        <div className="wp-sg__swatches">
          {SWATCHES.map((s) => (
            <div key={s.token} className="wp-sg__swatch">
              <div className="wp-sg__swatch-color" style={{ background: s.value }} />
              <div className="wp-sg__swatch-meta">
                <strong>{s.name}</strong>
                <code>
                  {s.token} · {s.value}
                </code>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Typography & Brand */}
      <div className="wp-sg__grid-2 wp-sg__section">
        <Card as="section">
          <h2>Typography</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--navy)' }}>
              Know the way <em>before</em> you go.
            </div>
            <p style={{ color: 'var(--muted)' }}>
              Body copy uses Inter for English (16px / 1.55) and Noto Sans Ethiopic for Amharic.
            </p>
            <p lang="am" style={{ fontSize: 16, fontWeight: 500 }}>
              የመንግስት አገልግሎቶች · ሰነዶች፣ ክፍያዎች፣ ደረጃዎች እና ቢሮዎች
            </p>
          </div>
        </Card>

        <Card as="section">
          <h2>Brand marks</h2>
          <div className="wp-sg__row" style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <PinLogo variant="navy" size={32} />
              <span className="wp-note" style={{ margin: 0 }}>Navy</span>
            </div>
            <div className="wp-sg__dark-strip" style={{ padding: '8px 14px' }}>
              <PinLogo variant="sand" size={32} />
              <span style={{ fontSize: 13 }}>Sand on navy</span>
            </div>
          </div>
          <p className="wp-note" style={{ margin: '0 0 8px' }}>
            Gold diamond divider with slow light sweep:
          </p>
          <Divider />
        </Card>
      </div>

      {/* Ethiopia Map */}
      <Card as="section" className="wp-sg__section">
        <h2>
          EthiopiaMap <Chip variant="demo">{t('common.demoBadge')}</Chip>
        </h2>
        <div className="wp-sg__map-box">
          <EthiopiaMap showRoute labels={['1 Find', '2 Prepare', '3 Visit']} />
        </div>
      </Card>

      {/* Buttons */}
      <Card as="section" className="wp-sg__section">
        <h2>Buttons</h2>
        <div className="wp-sg__row" style={{ marginBottom: 12 }}>
          <Button iconRight={<ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />}>
            Primary
          </Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="gold" glow>
            Gold CTA
          </Button>
          <Button
            variant="danger"
            icon={<Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />}
          >
            Danger
          </Button>
          <Button size="sm">Small</Button>
          <Button size="sm" variant="ghost">
            Small ghost
          </Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="wp-sg__dark-strip">
          <Button variant="gold">Gold on dark</Button>
          <Button variant="ghost-light">Ghost light</Button>
        </div>
      </Card>

      {/* Chips */}
      <Card as="section" className="wp-sg__section">
        <h2>Chips</h2>
        <div className="wp-sg__row">
          <Chip
            variant="ok"
            icon={<ShieldCheck size={14} strokeWidth={1.75} aria-hidden="true" />}
          >
            {t('common.verifiedBadge')}
          </Chip>
          <Chip
            variant="warn"
            icon={<TriangleAlert size={14} strokeWidth={1.75} aria-hidden="true" />}
          >
            {t('common.draftBadge')}
          </Chip>
          <Chip
            variant="demo"
            icon={<Info size={14} strokeWidth={1.75} aria-hidden="true" />}
          >
            {t('common.demoBadge')}
          </Chip>
          <Chip variant="plain">{t('common.soonBadge')}</Chip>
          <span className="wp-sg__dark-strip" style={{ padding: '6px 12px' }}>
            <Chip variant="glass">Glass on dark</Chip>
          </span>
        </div>
      </Card>

      {/* Cards & Icon Tiles */}
      <section className="wp-sg__section">
        <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: 12 }}>Cards and stagger motion</h2>
        <div className="wp-sg__grid-3">
          {[
            { label: 'Travel & identity', accent: 'id', icon: BookUser, note: 'Accent: --cat-id' },
            { label: 'Civil registration', accent: 'civil', icon: FileText, note: 'Accent: --cat-civil' },
            { label: 'Business & trade', accent: 'biz', icon: Briefcase, note: 'Accent: --cat-biz' },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.label}
                interactive
                accent={item.accent}
                className="stagger-item"
                style={staggerStyle(idx)}
              >
                <div className="wp-sg__icon-tile" style={{ marginBottom: 12 }}>
                  <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3>{item.label}</h3>
                <p className="wp-note">{item.note}</p>
              </Card>
            );
          })}
        </div>
        <div className="wp-sg__grid-2" style={{ marginTop: 16 }}>
          <Card dashed>
            <div className="wp-sg__row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
              <Tag size={20} strokeWidth={1.75} aria-hidden="true" />
              <Chip>{t('common.soonBadge')}</Chip>
            </div>
            <h3>Coming soon card</h3>
            <p className="wp-note">Dashed border with neutral surface.</p>
          </Card>
          <Card className={reveal.className} ref={reveal.ref}>
            <div className="wp-sg__row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
              <Flag size={20} strokeWidth={1.75} aria-hidden="true" />
              <Chip variant="ok">useReveal</Chip>
            </div>
            <h3>Scroll reveal card</h3>
            <p className="wp-note">Animates in via IntersectionObserver (instant if reduced motion).</p>
          </Card>
        </div>
      </section>

      {/* Form controls */}
      <Card as="section" className="wp-sg__section">
        <h2>Fields, inputs, textarea and select</h2>
        <div className="wp-sg__grid-2">
          <div className="wp-sg__form-stack">
            <Field label="Search" hint="Try searching a service name">
              <Input
                placeholder="Search a service..."
                startIcon={<Search size={18} strokeWidth={1.75} aria-hidden="true" />}
              />
            </Field>
            <Field label="Email" required error="Enter a valid email address.">
              <Input type="email" defaultValue="bad-email" />
            </Field>
            <Field label="Password">
              <Input
                type={showPw ? 'text' : 'password'}
                defaultValue="example-secret"
                endAdornment={
                  <button
                    type="button"
                    className="wp-sg__pw-btn"
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPw((prev) => !prev)}
                  >
                    {showPw ? (
                      <EyeOff size={18} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Eye size={18} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                }
              />
            </Field>
          </div>

          <div className="wp-sg__form-stack">
            <Field label="Category">
              <Select
                defaultValue="id"
                options={[
                  { value: 'id', label: 'Travel and identity' },
                  { value: 'civil', label: 'Civil registration' },
                  { value: 'biz', label: 'Business and trade' },
                ]}
              />
            </Field>
            <Field label="Notes">
              <Textarea rows={4} placeholder="Write a short note..." />
            </Field>
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card as="section" className="wp-sg__section">
        <h2>
          Table <Chip variant="demo">{t('common.demoBadge')}</Chip>
        </h2>
        <Table
          caption="Sample styleguide table"
          columns={[
            { key: 'item', label: 'Item' },
            { key: 'category', label: 'Category' },
            {
              key: 'status',
              label: 'Status',
              render: (row) => (
                <Chip variant={row.status}>
                  {row.status === 'ok' ? 'Verified' : row.status === 'warn' ? 'Draft' : 'Demo'}
                </Chip>
              ),
            },
            { key: 'amount', label: 'Note', align: 'right' },
          ]}
          rows={DEMO_ROWS}
        />
      </Card>

      {/* ProgressBar & Segmented & Count-up */}
      <div className="wp-sg__grid-2 wp-sg__section">
        <Card as="section">
          <h2>ProgressBar</h2>
          <ProgressBar
            value={readyCount}
            max={CHECKLIST_ITEMS.length}
            label="Sample checklist progress"
            showText={`${readyCount} of ${CHECKLIST_ITEMS.length} ready`}
          />
          <div style={{ marginTop: 10 }}>
            {CHECKLIST_ITEMS.map((label, idx) => (
              <label key={label} className="wp-sg__check">
                <input
                  type="checkbox"
                  checked={checked[idx]}
                  onChange={() => toggleCheck(idx)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
          {readyCount === CHECKLIST_ITEMS.length && (
            <div className="wp-sg__ready">
              <CircleCheck size={18} strokeWidth={1.75} aria-hidden="true" />
              <span>Checklist complete!</span>
            </div>
          )}
        </Card>

        <Card as="section">
          <h2>Segmented tabs &amp; useCountUp</h2>
          <Segmented
            ariaLabel="Preview language toggle"
            value={segment}
            onChange={setSegment}
            options={[
              { value: 'en', label: 'English' },
              { value: 'am', label: 'አማርኛ' },
            ]}
          />
          <p className="wp-note" style={{ marginBottom: 16 }}>
            Selected tab: <strong>{segment === 'en' ? 'English' : 'አማርኛ'}</strong> (supports arrow keys).
          </p>

          <CountUpStats key={countKey} />
          <Button size="sm" variant="ghost" onClick={() => setCountKey((k) => k + 1)}>
            Replay count-up
          </Button>
        </Card>
      </div>

      {/* Accordion & Skeleton */}
      <div className="wp-sg__grid-2 wp-sg__section">
        <Card as="section">
          <h2>Accordion</h2>
          <Accordion
            items={[
              {
                id: 'a1',
                title: 'Is Basic free?',
                defaultOpen: true,
                content: 'Yes. All Basic guidance is free to browse and search.',
              },
              {
                id: 'a2',
                title: 'Are Premium values real?',
                content: 'No. Premium window numbers, handlers and slots use labelled demo data.',
              },
              {
                id: 'a3',
                title: 'How do icons work?',
                content: 'All icons come from lucide-react with strokeWidth 1.75.',
              },
            ]}
          />
        </Card>

        <Card as="section">
          <h2>Skeleton</h2>
          <div className="wp-sg__form-stack">
            <Skeleton variant="title" />
            <Skeleton variant="line" lines={3} />
            <div className="wp-sg__row">
              <Skeleton variant="circle" />
              <div style={{ flex: 1 }}>
                <Skeleton variant="line" lines={2} />
              </div>
            </div>
            <Skeleton variant="rect" height={56} />
          </div>
        </Card>
      </div>

      {/* Toast */}
      <Card as="section" className="wp-sg__section">
        <h2>Toast</h2>
        <div className="wp-sg__grid-2" style={{ marginBottom: 14 }}>
          <Toast variant="info" title="Info" message="Neutral notification preview." duration={0} />
          <Toast variant="ok" title="Saved" message="Changes stored successfully." duration={0} />
          <Toast variant="warn" title="Draft" message="Confirm with the office." duration={0} />
          <Toast variant="error" title="Error" message="Check the highlighted input." duration={0} />
        </div>
        <ToastDemoButtons />
      </Card>

      {/* Signed-in Header preview */}
      <Card as="section" className="wp-sg__section">
        <h2>
          Signed-in SiteHeader preview <Chip variant="demo">{t('common.demoBadge')}</Chip>
        </h2>
        <p className="wp-note" style={{ margin: '0 0 12px' }}>
          Click the avatar button to inspect the account menu dropdown.
        </p>
        <div className="wp-sg__header-demo">
          <SiteHeader user={DEMO_USER} onLogout={() => {}} />
        </div>
      </Card>
    </div>
  );
}

export function StyleguidePage() {
  return (
    <ToastProvider>
      <AppShell>
        <StyleguideContent />
      </AppShell>
    </ToastProvider>
  );
}

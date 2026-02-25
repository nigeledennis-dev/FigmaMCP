import { useState } from 'react'
import { Alert, Avatar, AvatarGroup, Badge, Button, Card, CardBody, CardFooter, CardHeader, Checkbox, Input, Toggle } from './components'
import { Heading, Text } from './components/Typography'
import styles from './App.module.css'

// ============================================
// ICONS
// ============================================

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M14 14L10.4 10.4M11.6 7C11.6 9.54 9.54 11.6 7 11.6C4.46 11.6 2.4 9.54 2.4 7C2.4 4.46 4.46 2.4 7 2.4C9.54 2.4 11.6 4.46 11.6 7Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
)

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M2 4H14V12H2V4ZM2 4L8 9L14 4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

const ArrowRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// ============================================
// SECTION COMPONENT
// ============================================

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <Heading as="h2" size="xl">{title}</Heading>
        {description && <Text color="secondary">{description}</Text>}
      </div>
      <div className={styles.sectionContent}>{children}</div>
    </section>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className={styles.row}>
      <Text size="sm" color="tertiary" className={styles.rowLabel}>{label}</Text>
      <div className={styles.rowContent}>{children}</div>
    </div>
  )
}

// ============================================
// APP
// ============================================

export default function App() {
  const [checked, setChecked] = useState(false)
  const [toggled, setToggled] = useState(true)
  const [alertVisible, setAlertVisible] = useState(true)

  return (
    <div className={styles.app}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerLogo}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <rect width="28" height="28" rx="8" fill="#2563EB" />
              <path d="M8 14L12 18L20 10" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <Heading as="h1" size="lg">Design System</Heading>
          </div>
          <Badge variant="subtle" color="primary">v1.0.0</Badge>
        </div>
      </header>

      {/* Main */}
      <main className={styles.main}>
        <div className={styles.intro}>
          <Heading as="h1" size="4xl">Component Library</Heading>
          <Text size="lg" color="secondary">
            A comprehensive design system built with React and TypeScript. All components follow
            consistent design tokens for colors, typography, and spacing.
          </Text>
        </div>

        {/* Color Tokens */}
        <Section title="Colors" description="Semantic color palette used across all components.">
          <div className={styles.colorGrid}>
            {[
              { name: 'Primary', var: '--color-primary-', shades: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] },
              { name: 'Secondary', var: '--color-secondary-', shades: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] },
              { name: 'Neutral', var: '--color-neutral-', shades: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] },
              { name: 'Success', var: '--color-success-', shades: [50, 100, 200, 500, 600, 700] },
              { name: 'Warning', var: '--color-warning-', shades: [50, 100, 200, 500, 600, 700] },
              { name: 'Error', var: '--color-error-', shades: [50, 100, 200, 500, 600, 700] },
            ].map((palette) => (
              <div key={palette.name} className={styles.colorPalette}>
                <Text size="sm" weight="semibold" className={styles.colorName}>{palette.name}</Text>
                <div className={styles.colorSwatches}>
                  {palette.shades.map((shade) => (
                    <div
                      key={shade}
                      className={styles.colorSwatch}
                      style={{ backgroundColor: `var(${palette.var}${shade})` }}
                      title={`${palette.name} ${shade}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Typography */}
        <Section title="Typography" description="Type scale and weight system built on Inter.">
          <div className={styles.typeScale}>
            {[
              { size: 'xs', label: '12px / xs', text: 'The quick brown fox jumps over the lazy dog' },
              { size: 'sm', label: '14px / sm', text: 'The quick brown fox jumps over the lazy dog' },
              { size: 'md', label: '16px / md', text: 'The quick brown fox jumps over the lazy dog' },
              { size: 'lg', label: '18px / lg', text: 'The quick brown fox jumps over the lazy dog' },
              { size: 'xl', label: '20px / xl', text: 'The quick brown fox jumps over' },
              { size: '2xl', label: '24px / 2xl', text: 'The quick brown fox' },
              { size: '3xl', label: '30px / 3xl', text: 'Design System' },
              { size: '4xl', label: '36px / 4xl', text: 'Design System' },
            ].map(({ size, label, text }) => (
              <div key={size} className={styles.typeRow}>
                <Text size="xs" color="tertiary" className={styles.typeLabel}>{label}</Text>
                <p style={{ fontSize: `var(--font-size-${size})`, fontFamily: 'var(--font-family-sans)' }}>{text}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Buttons */}
        <Section title="Button" description="Interactive action elements in multiple variants and sizes.">
          <Row label="Variants">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
          </Row>
          <Row label="Sizes">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </Row>
          <Row label="With Icons">
            <Button iconLeft={<PlusIcon />}>New Item</Button>
            <Button variant="outline" iconRight={<ArrowRightIcon />}>Learn More</Button>
            <Button variant="ghost" iconLeft={<SearchIcon />}>Search</Button>
          </Row>
          <Row label="States">
            <Button loading>Loading</Button>
            <Button disabled>Disabled</Button>
          </Row>
        </Section>

        {/* Badges */}
        <Section title="Badge" description="Labels for status, categories, and metadata.">
          <Row label="Subtle (default)">
            <Badge color="primary">Primary</Badge>
            <Badge color="secondary">Secondary</Badge>
            <Badge color="success">Success</Badge>
            <Badge color="warning">Warning</Badge>
            <Badge color="error">Error</Badge>
            <Badge color="neutral">Neutral</Badge>
          </Row>
          <Row label="Solid">
            <Badge variant="solid" color="primary">Primary</Badge>
            <Badge variant="solid" color="secondary">Secondary</Badge>
            <Badge variant="solid" color="success">Success</Badge>
            <Badge variant="solid" color="warning">Warning</Badge>
            <Badge variant="solid" color="error">Error</Badge>
            <Badge variant="solid" color="neutral">Neutral</Badge>
          </Row>
          <Row label="Outline">
            <Badge variant="outline" color="primary">Primary</Badge>
            <Badge variant="outline" color="secondary">Secondary</Badge>
            <Badge variant="outline" color="success">Success</Badge>
            <Badge variant="outline" color="warning">Warning</Badge>
            <Badge variant="outline" color="error">Error</Badge>
            <Badge variant="outline" color="neutral">Neutral</Badge>
          </Row>
          <Row label="With Dot">
            <Badge dot color="success">Active</Badge>
            <Badge dot color="warning">Pending</Badge>
            <Badge dot color="error">Offline</Badge>
            <Badge dot color="neutral">Inactive</Badge>
          </Row>
          <Row label="Sizes">
            <Badge size="sm">Small</Badge>
            <Badge size="md">Medium</Badge>
            <Badge size="lg">Large</Badge>
          </Row>
        </Section>

        {/* Inputs */}
        <Section title="Input" description="Form input fields with labels, helper text, and validation.">
          <Row label="Default">
            <Input label="Email address" placeholder="you@example.com" type="email" iconLeft={<MailIcon />} />
            <Input label="Search" placeholder="Search..." iconLeft={<SearchIcon />} />
          </Row>
          <Row label="Sizes">
            <Input size="sm" placeholder="Small input" />
            <Input size="md" placeholder="Medium input" />
            <Input size="lg" placeholder="Large input" />
          </Row>
          <Row label="States">
            <Input label="With helper" placeholder="Enter value" helperText="This is a helpful hint." />
            <Input label="With error" placeholder="Enter value" error="This field is required." defaultValue="invalid" />
            <Input label="Disabled" placeholder="Cannot edit" disabled />
          </Row>
        </Section>

        {/* Alerts */}
        <Section title="Alert" description="Contextual feedback messages for user actions.">
          <Alert variant="info" title="Information">
            This is an informational message. It provides useful context to the user.
          </Alert>
          <Alert variant="success" title="Success!">
            Your changes have been saved successfully.
          </Alert>
          <Alert variant="warning" title="Warning">
            Please review your settings before continuing.
          </Alert>
          {alertVisible ? (
            <Alert variant="error" title="Error occurred" onDismiss={() => setAlertVisible(false)}>
              Something went wrong. Please try again later.
            </Alert>
          ) : (
            <Button size="sm" variant="outline" onClick={() => setAlertVisible(true)}>
              Show error alert
            </Button>
          )}
        </Section>

        {/* Cards */}
        <Section title="Card" description="Content containers with multiple layout options.">
          <div className={styles.cardGrid}>
            <Card variant="elevated">
              <CardHeader>
                <div>
                  <Heading as="h3" size="md">Elevated Card</Heading>
                  <Text size="sm" color="secondary">With header, body, and footer</Text>
                </div>
                <Badge color="primary">New</Badge>
              </CardHeader>
              <CardBody>
                <Text color="secondary">
                  Cards are flexible content containers. They support three variants: elevated,
                  outlined, and filled. Use them to group related information.
                </Text>
              </CardBody>
              <CardFooter>
                <Button size="sm">Action</Button>
                <Button size="sm" variant="ghost">Cancel</Button>
              </CardFooter>
            </Card>

            <Card variant="outlined">
              <CardHeader>
                <Heading as="h3" size="md">Outlined Card</Heading>
              </CardHeader>
              <CardBody>
                <Text color="secondary">
                  The outlined variant uses a subtle border instead of a shadow for a cleaner look.
                </Text>
              </CardBody>
              <CardFooter>
                <Button size="sm" variant="outline">Learn More</Button>
              </CardFooter>
            </Card>

            <Card variant="filled" padding="lg">
              <Heading as="h3" size="md">Filled Card</Heading>
              <Text color="secondary" style={{ marginTop: '8px' }}>
                The filled variant uses a subtle background color for a softer appearance.
              </Text>
            </Card>
          </div>
        </Section>

        {/* Avatars */}
        <Section title="Avatar" description="User profile pictures with fallback states.">
          <Row label="Sizes">
            <Avatar size="xs" name="Alice Johnson" />
            <Avatar size="sm" name="Bob Smith" />
            <Avatar size="md" name="Carol White" />
            <Avatar size="lg" name="David Brown" />
            <Avatar size="xl" name="Emma Davis" />
          </Row>
          <Row label="Shapes">
            <Avatar shape="circle" name="Alice Johnson" size="lg" />
            <Avatar shape="square" name="Bob Smith" size="lg" />
          </Row>
          <Row label="With Status">
            <Avatar name="Alice Johnson" size="md" online={true} />
            <Avatar name="Bob Smith" size="md" online={false} />
          </Row>
          <Row label="Placeholder">
            <Avatar size="md" />
            <Avatar size="md" name="JD" />
          </Row>
          <Row label="Group">
            <AvatarGroup max={3}>
              <Avatar name="Alice Johnson" />
              <Avatar name="Bob Smith" />
              <Avatar name="Carol White" />
              <Avatar name="David Brown" />
              <Avatar name="Emma Davis" />
            </AvatarGroup>
          </Row>
        </Section>

        {/* Checkbox & Toggle */}
        <Section title="Selection Controls" description="Checkboxes and toggles for boolean selections.">
          <Row label="Checkbox">
            <Checkbox
              label="I agree to the terms and conditions"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
            />
            <Checkbox label="Receive email notifications" defaultChecked />
            <Checkbox label="Disabled option" disabled />
            <Checkbox label="With helper text" helperText="This setting can be changed later in your profile." />
          </Row>
          <Row label="Toggle">
            <Toggle
              label="Dark mode"
              checked={toggled}
              onChange={(e) => setToggled(e.target.checked)}
            />
            <Toggle label="Email notifications" size="sm" defaultChecked />
            <Toggle label="Disabled" disabled />
          </Row>
        </Section>

        {/* Spacing */}
        <Section title="Spacing" description="4px base grid system used for all layout spacing.">
          <div className={styles.spacingGrid}>
            {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16].map((step) => (
              <div key={step} className={styles.spacingItem}>
                <div
                  className={styles.spacingBox}
                  style={{ width: `calc(${step} * 4px)`, minWidth: `calc(${step} * 4px)` }}
                />
                <Text size="xs" color="secondary">{step * 4}px</Text>
                <Text size="xs" color="tertiary">space-{step}</Text>
              </div>
            ))}
          </div>
        </Section>

        {/* Border Radius */}
        <Section title="Border Radius" description="Consistent corner radius scale.">
          <div className={styles.radiusGrid}>
            {[
              { name: 'None', var: 'var(--radius-none)' },
              { name: 'XS (2px)', var: 'var(--radius-xs)' },
              { name: 'SM (4px)', var: 'var(--radius-sm)' },
              { name: 'MD (6px)', var: 'var(--radius-md)' },
              { name: 'LG (8px)', var: 'var(--radius-lg)' },
              { name: 'XL (12px)', var: 'var(--radius-xl)' },
              { name: '2XL (16px)', var: 'var(--radius-2xl)' },
              { name: 'Full', var: 'var(--radius-full)' },
            ].map(({ name, var: radius }) => (
              <div key={name} className={styles.radiusItem}>
                <div
                  className={styles.radiusBox}
                  style={{ borderRadius: radius }}
                />
                <Text size="xs" color="secondary">{name}</Text>
              </div>
            ))}
          </div>
        </Section>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <Text size="sm" color="tertiary">
          Design System — Built with React + TypeScript
        </Text>
      </footer>
    </div>
  )
}

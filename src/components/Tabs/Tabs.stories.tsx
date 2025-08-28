import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from './Tabs';

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleTabs = [
  {
    key: 'overview',
    label: 'Overview',
    content: (
      <div>
        <h3>Overview</h3>
        <p>This is the overview tab content. It contains general information about the topic.</p>
      </div>
    ),
  },
  {
    key: 'details',
    label: 'Details',
    content: (
      <div>
        <h3>Details</h3>
        <p>This tab contains detailed information with more specific data and metrics.</p>
        <ul>
          <li>Feature 1: Description</li>
          <li>Feature 2: Description</li>
          <li>Feature 3: Description</li>
        </ul>
      </div>
    ),
  },
  {
    key: 'settings',
    label: 'Settings',
    content: (
      <div>
        <h3>Settings</h3>
        <p>Configure your preferences and options here.</p>
      </div>
    ),
  },
];

export const Default: Story = {
  args: {
    items: sampleTabs,
  },
};

export const Pills: Story = {
  args: {
    items: sampleTabs,
    variant: 'pills',
  },
};

export const WithBadges: Story = {
  args: {
    items: [
      { ...sampleTabs[0], badge: 5 },
      { ...sampleTabs[1], badge: 12 },
      { ...sampleTabs[2] },
    ],
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h4>Small</h4>
        <Tabs items={sampleTabs} size="small" />
      </div>
      <div>
        <h4>Medium</h4>
        <Tabs items={sampleTabs} size="medium" />
      </div>
      <div>
        <h4>Large</h4>
        <Tabs items={sampleTabs} size="large" />
      </div>
    </div>
  ),
};
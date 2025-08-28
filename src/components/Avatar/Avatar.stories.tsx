import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar, AvatarGroup } from './Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Avatar component for displaying user profile pictures, initials, or fallback icons.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large', 'extra-large'],
    },
    shape: {
      control: 'select',
      options: ['circular', 'square'],
    },
    status: {
      control: 'select',
      options: ['online', 'away', 'busy', 'offline'],
    },
    clickable: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    initials: 'JD',
  },
};

export const WithImage: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    alt: 'John Doe',
  },
};

export const WithStatus: Story = {
  args: {
    initials: 'JD',
    status: 'online',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Avatar size="small" initials="S" />
      <Avatar size="medium" initials="M" />
      <Avatar size="large" initials="L" />
      <Avatar size="extra-large" initials="XL" />
    </div>
  ),
};

export const AllStatuses: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Avatar initials="ON" status="online" />
      <Avatar initials="AW" status="away" />
      <Avatar initials="BY" status="busy" />
      <Avatar initials="OF" status="offline" />
    </div>
  ),
};

export const Square: Story = {
  args: {
    initials: 'SQ',
    shape: 'square',
  },
};

export const Group: Story = {
  render: () => (
    <AvatarGroup
      members={[
        { initials: 'JD', status: 'online' },
        { initials: 'SM', status: 'away' },
        { initials: 'AB', status: 'busy' },
        { initials: 'CD', status: 'offline' },
        { initials: 'EF' },
        { initials: 'GH' },
      ]}
      max={4}
    />
  ),
};
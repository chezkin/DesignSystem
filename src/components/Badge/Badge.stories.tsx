import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';
import { useState } from 'react';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Badge component for labels, status indicators, and tags. Supports multiple variants, sizes, and can be made removable.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'warning', 'error', 'outline', 'outline-primary'],
      description: 'The visual variant of the badge',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'The size of the badge',
    },
    removable: {
      control: 'boolean',
      description: 'Whether the badge is removable (shows X button)',
    },
    dot: {
      control: 'boolean',
      description: 'Show a colored dot indicator',
    },
    dotColor: {
      control: 'select',
      options: ['primary', 'success', 'warning', 'error'],
      description: 'Color of the dot (if dot is enabled)',
    },
    numerical: {
      control: 'boolean',
      description: 'Whether this is a numerical badge (optimized for numbers)',
    },
    children: {
      control: 'text',
      description: 'The content of the badge',
    },
  },
  args: {
    children: 'Badge',
    variant: 'secondary',
    size: 'medium',
    removable: false,
    dot: false,
    dotColor: 'primary',
    numerical: false,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Default',
  },
};

export const Primary: Story = {
  args: {
    children: 'Primary',
    variant: 'primary',
  },
};

export const Success: Story = {
  args: {
    children: 'Success',
    variant: 'success',
  },
};

export const Warning: Story = {
  args: {
    children: 'Warning',
    variant: 'warning',
  },
};

export const Error: Story = {
  args: {
    children: 'Error',
    variant: 'error',
  },
};

export const Outline: Story = {
  args: {
    children: 'Outline',
    variant: 'outline',
  },
};

export const Removable: Story = {
  args: {
    children: 'Removable',
    removable: true,
    onRemove: () => alert('Badge removed!'),
  },
};

export const WithDot: Story = {
  args: {
    children: 'Online',
    dot: true,
    dotColor: 'success',
  },
};

export const Numerical: Story = {
  args: {
    children: '99',
    variant: 'primary',
    numerical: true,
  },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Badge size="small">Small</Badge>
      <Badge size="medium">Medium</Badge>
      <Badge size="large">Large</Badge>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="error">Error</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="outline-primary">Outline Primary</Badge>
    </div>
  ),
};

export const TagList: Story = {
  render: () => {
    const [tags, setTags] = useState(['React', 'TypeScript', 'Storybook', 'CSS']);
    
    const removeTag = (tagToRemove: string) => {
      setTags(tags.filter(tag => tag !== tagToRemove));
    };

    return (
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {tags.map(tag => (
          <Badge
            key={tag}
            removable
            onRemove={() => removeTag(tag)}
          >
            {tag}
          </Badge>
        ))}
      </div>
    );
  },
};

export const StatusIndicators: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <Badge variant="success" dot dotColor="success">Online</Badge>
      <Badge variant="warning" dot dotColor="warning">Away</Badge>
      <Badge variant="error" dot dotColor="error">Offline</Badge>
      <Badge variant="secondary" dot dotColor="primary">Idle</Badge>
    </div>
  ),
};

export const NotificationBadges: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <span style={{ padding: '0.5rem 1rem', background: '#f3f4f6', borderRadius: '0.5rem' }}>
          Inbox
        </span>
        <Badge
          variant="primary"
          numerical
          size="small"
          style={{ position: 'absolute', top: '-0.5rem', right: '-0.5rem' }}
        >
          12
        </Badge>
      </div>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <span style={{ padding: '0.5rem 1rem', background: '#f3f4f6', borderRadius: '0.5rem' }}>
          Notifications
        </span>
        <Badge
          variant="error"
          numerical
          size="small"
          style={{ position: 'absolute', top: '-0.5rem', right: '-0.5rem' }}
        >
          99+
        </Badge>
      </div>
    </div>
  ),
};
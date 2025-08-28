import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast } from './Toast';

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    title: 'Success!',
    description: 'Your changes have been saved.',
    variant: 'success',
  },
};

export const Error: Story = {
  args: {
    title: 'Error occurred',
    description: 'Something went wrong. Please try again.',
    variant: 'error',
  },
};

export const Warning: Story = {
  args: {
    title: 'Warning',
    description: 'This action cannot be undone.',
    variant: 'warning',
  },
};

export const Info: Story = {
  args: {
    title: 'Information',
    description: 'Your session will expire in 5 minutes.',
    variant: 'info',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Toast title="Success!" description="Operation completed successfully." variant="success" />
      <Toast title="Error!" description="Something went wrong." variant="error" />
      <Toast title="Warning!" description="Please proceed with caution." variant="warning" />
      <Toast title="Info" description="Here's some helpful information." variant="info" />
    </div>
  ),
};
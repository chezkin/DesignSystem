import type { Meta, StoryObj } from '@storybook/react-vite';
import { Progress, Spinner } from './Progress';

const progressMeta: Meta<typeof Progress> = {
  title: 'Components/Progress',
  component: Progress,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default progressMeta;
type ProgressStory = StoryObj<typeof progressMeta>;

export const Default: ProgressStory = {
  args: {
    value: 65,
  },
};

export const WithLabel: ProgressStory = {
  args: {
    value: 75,
    label: 'Upload Progress',
    showValue: true,
  },
};

export const AllSizes: ProgressStory = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px' }}>
      <Progress value={25} size="small" label="Small" />
      <Progress value={50} size="medium" label="Medium" />
      <Progress value={75} size="large" label="Large" />
    </div>
  ),
};

export const AllVariants: ProgressStory = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px' }}>
      <Progress value={60} variant="primary" label="Primary" />
      <Progress value={80} variant="success" label="Success" />
      <Progress value={40} variant="warning" label="Warning" />
      <Progress value={20} variant="error" label="Error" />
    </div>
  ),
};

const spinnerMeta: Meta<typeof Spinner> = {
  title: 'Components/Spinner',
  component: Spinner,
  parameters: {
    layout: 'centered',
  },
};

export const SmallSpinner: StoryObj<typeof spinnerMeta> = {
  args: {
    size: 'small',
  },
};

export const LargeSpinner: StoryObj<typeof spinnerMeta> = {
  args: {
    size: 'large',
  },
};
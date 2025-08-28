import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardHeader, CardBody, CardFooter } from './Card';
import { Button } from '../Button';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'This is a basic card content.',
  },
};

export const WithHeader: Story = {
  render: () => (
    <Card padding="none">
      <CardHeader title="Card Title" subtitle="Optional subtitle" />
      <CardBody>
        This is the card content area. You can put any content here.
      </CardBody>
    </Card>
  ),
};

export const WithFooter: Story = {
  render: () => (
    <Card padding="none">
      <CardHeader title="Product Card" />
      <CardBody>
        A great product with amazing features that you will love.
      </CardBody>
      <CardFooter>
        <Button variant="outline">Cancel</Button>
        <Button>Purchase</Button>
      </CardFooter>
    </Card>
  ),
};

export const Clickable: Story = {
  args: {
    children: 'Click me!',
    clickable: true,
    onClick: () => alert('Card clicked!'),
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', width: '600px' }}>
      <Card>Default Card</Card>
      <Card variant="elevated">Elevated Card</Card>
      <Card variant="outlined">Outlined Card</Card>
      <Card variant="flat">Flat Card</Card>
    </div>
  ),
};
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion } from './Accordion';

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleItems = [
  {
    key: 'item1',
    title: 'What is this component?',
    content: (
      <p>
        This is an accordion component that allows you to create collapsible content sections.
        It supports multiple items and can be configured to allow multiple sections open at once.
      </p>
    ),
  },
  {
    key: 'item2',
    title: 'How do I use it?',
    content: (
      <div>
        <p>You can use the accordion component by providing an array of items:</p>
        <ul>
          <li>Each item needs a unique key</li>
          <li>A title for the header</li>
          <li>Content to display when expanded</li>
        </ul>
      </div>
    ),
  },
  {
    key: 'item3',
    title: 'Can I customize it?',
    content: (
      <p>
        Yes! The accordion component supports various props like multiple selection,
        default open items, and custom styling through CSS classes.
      </p>
    ),
  },
];

export const Default: Story = {
  args: {
    items: sampleItems,
  },
};

export const Multiple: Story = {
  args: {
    items: sampleItems,
    multiple: true,
    defaultOpenItems: ['item1', 'item2'],
  },
};

export const SingleOpen: Story = {
  args: {
    items: sampleItems,
    defaultOpenItems: ['item1'],
  },
};
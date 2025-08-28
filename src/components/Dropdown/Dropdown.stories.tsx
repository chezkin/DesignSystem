import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dropdown } from './Dropdown';
import { useState } from 'react';

const meta: Meta<typeof Dropdown> = {
  title: 'Components/Dropdown',
  component: Dropdown,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'date', label: 'Date' },
];

export const Default: Story = {
  args: {
    options,
    placeholder: 'Choose a fruit',
  },
};

export const WithDefaultValue: Story = {
  args: {
    options,
    defaultValue: 'banana',
    placeholder: 'Choose a fruit',
  },
};

export const Disabled: Story = {
  args: {
    options,
    disabled: true,
    placeholder: 'Disabled dropdown',
  },
};

export const WithDisabledOptions: Story = {
  args: {
    options: [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana (out of stock)', disabled: true },
      { value: 'cherry', label: 'Cherry' },
      { value: 'date', label: 'Date (out of stock)', disabled: true },
    ],
    placeholder: 'Some options disabled',
  },
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState('');
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
        <Dropdown
          options={options}
          value={value}
          onChange={setValue}
          placeholder="Choose a fruit"
        />
        <p>Selected value: {value || 'None'}</p>
      </div>
    );
  },
};
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch, Checkbox, RadioGroup } from './Toggle';
import { useState } from 'react';

// Switch Stories
const switchMeta: Meta<typeof Switch> = {
  title: 'Components/Toggle/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A modern toggle switch component for boolean values with smooth animations and accessibility features.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'The size of the switch',
    },
    checked: {
      control: 'boolean',
      description: 'Whether the switch is checked',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the switch is disabled',
    },
    label: {
      control: 'text',
      description: 'The label for the switch',
    },
  },
  args: {
    label: 'Enable notifications',
    size: 'medium',
    checked: false,
    disabled: false,
  },
};

export default switchMeta;
type SwitchStory = StoryObj<typeof switchMeta>;

export const SwitchDefault: SwitchStory = {
  name: 'Default',
  args: {
    label: 'Enable notifications',
  },
};

export const SwitchChecked: SwitchStory = {
  name: 'Checked',
  args: {
    label: 'Dark mode enabled',
    checked: true,
  },
};

export const SwitchDisabled: SwitchStory = {
  name: 'Disabled',
  args: {
    label: 'Feature unavailable',
    disabled: true,
  },
};

export const SwitchDisabledChecked: SwitchStory = {
  name: 'Disabled Checked',
  args: {
    label: 'Always enabled feature',
    checked: true,
    disabled: true,
  },
};

export const SwitchSizes: SwitchStory = {
  name: 'All Sizes',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <Switch label="Small switch" size="small" />
      <Switch label="Medium switch" size="medium" />
      <Switch label="Large switch" size="large" />
    </div>
  ),
};

export const SwitchInteractive: SwitchStory = {
  name: 'Interactive',
  render: () => {
    const [checked, setChecked] = useState(false);
    return (
      <Switch
        label={`Notifications are ${checked ? 'enabled' : 'disabled'}`}
        checked={checked}
        onChange={setChecked}
      />
    );
  },
};

// Checkbox Stories
const checkboxMeta: Meta<typeof Checkbox> = {
  title: 'Components/Toggle/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A checkbox component supporting checked, unchecked, and indeterminate states with accessibility features.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'The size of the checkbox',
    },
    checked: {
      control: 'boolean',
      description: 'Whether the checkbox is checked',
    },
    indeterminate: {
      control: 'boolean',
      description: 'Whether the checkbox is in an indeterminate state',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the checkbox is disabled',
    },
    state: {
      control: 'select',
      options: ['default', 'error'],
      description: 'The visual state of the checkbox',
    },
    label: {
      control: 'text',
      description: 'The label for the checkbox',
    },
  },
  args: {
    label: 'Accept terms and conditions',
    size: 'medium',
    checked: false,
    indeterminate: false,
    disabled: false,
    state: 'default',
  },
};

export const CheckboxDefault: StoryObj<typeof checkboxMeta> = {
  name: 'Default',
  args: {
    label: 'Accept terms and conditions',
  },
};

export const CheckboxChecked: StoryObj<typeof checkboxMeta> = {
  name: 'Checked',
  args: {
    label: 'I agree to the terms',
    checked: true,
  },
};

export const CheckboxIndeterminate: StoryObj<typeof checkboxMeta> = {
  name: 'Indeterminate',
  args: {
    label: 'Select all items (some selected)',
    indeterminate: true,
  },
};

export const CheckboxError: StoryObj<typeof checkboxMeta> = {
  name: 'Error State',
  args: {
    label: 'This field is required',
    state: 'error',
  },
};

export const CheckboxDisabled: StoryObj<typeof checkboxMeta> = {
  name: 'Disabled',
  args: {
    label: 'Feature not available',
    disabled: true,
  },
};

export const CheckboxSizes: StoryObj<typeof checkboxMeta> = {
  name: 'All Sizes',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <Checkbox label="Small checkbox" size="small" />
      <Checkbox label="Medium checkbox" size="medium" />
      <Checkbox label="Large checkbox" size="large" />
    </div>
  ),
};

export const CheckboxList: StoryObj<typeof checkboxMeta> = {
  name: 'Checkbox List',
  render: () => {
    const [selectedItems, setSelectedItems] = useState<string[]>([]);
    
    const items = [
      { id: 'apple', label: 'Apple' },
      { id: 'banana', label: 'Banana' },
      { id: 'cherry', label: 'Cherry' },
      { id: 'date', label: 'Date' },
    ];

    const allSelected = selectedItems.length === items.length;
    const someSelected = selectedItems.length > 0 && selectedItems.length < items.length;

    const handleSelectAll = (checked: boolean) => {
      setSelectedItems(checked ? items.map(item => item.id) : []);
    };

    const handleItemToggle = (itemId: string, checked: boolean) => {
      setSelectedItems(prev => 
        checked 
          ? [...prev, itemId]
          : prev.filter(id => id !== itemId)
      );
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start' }}>
        <Checkbox
          label="Select all fruits"
          checked={allSelected}
          indeterminate={someSelected}
          onChange={handleSelectAll}
        />
        <div style={{ paddingLeft: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {items.map(item => (
            <Checkbox
              key={item.id}
              label={item.label}
              checked={selectedItems.includes(item.id)}
              onChange={(checked) => handleItemToggle(item.id, checked)}
            />
          ))}
        </div>
      </div>
    );
  },
};

// Radio & RadioGroup Stories
const radioGroupMeta: Meta<typeof RadioGroup> = {
  title: 'Components/Toggle/RadioGroup',
  component: RadioGroup,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A radio group component for single-select interactions with multiple options.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'The size of the radio buttons',
    },
    direction: {
      control: 'select',
      options: ['vertical', 'horizontal'],
      description: 'The layout direction of the radio buttons',
    },
    state: {
      control: 'select',
      options: ['default', 'error'],
      description: 'The visual state of the radio group',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the entire group is disabled',
    },
    required: {
      control: 'boolean',
      description: 'Whether the field is required',
    },
    label: {
      control: 'text',
      description: 'The label for the radio group',
    },
    helperText: {
      control: 'text',
      description: 'Helper text to display below the radio group',
    },
  },
  args: {
    label: 'Choose your favorite color',
    name: 'color',
    options: [
      { label: 'Red', value: 'red' },
      { label: 'Blue', value: 'blue' },
      { label: 'Green', value: 'green' },
    ],
    size: 'medium',
    direction: 'vertical',
    state: 'default',
    disabled: false,
    required: false,
  },
};

export const RadioGroupDefault: StoryObj<typeof radioGroupMeta> = {
  name: 'Default',
  args: {
    label: 'Choose your favorite color',
    name: 'color',
    options: [
      { label: 'Red', value: 'red' },
      { label: 'Blue', value: 'blue' },
      { label: 'Green', value: 'green' },
    ],
  },
};

export const RadioGroupHorizontal: StoryObj<typeof radioGroupMeta> = {
  name: 'Horizontal Layout',
  args: {
    label: 'Select size',
    name: 'size',
    direction: 'horizontal',
    options: [
      { label: 'Small', value: 'small' },
      { label: 'Medium', value: 'medium' },
      { label: 'Large', value: 'large' },
    ],
  },
};

export const RadioGroupWithHelper: StoryObj<typeof radioGroupMeta> = {
  name: 'With Helper Text',
  args: {
    label: 'Shipping method',
    name: 'shipping',
    required: true,
    helperText: 'Choose your preferred delivery method',
    options: [
      { label: 'Standard (5-7 days)', value: 'standard' },
      { label: 'Express (2-3 days)', value: 'express' },
      { label: 'Overnight (1 day)', value: 'overnight' },
    ],
  },
};

export const RadioGroupError: StoryObj<typeof radioGroupMeta> = {
  name: 'Error State',
  args: {
    label: 'Payment method',
    name: 'payment',
    state: 'error',
    helperText: 'Please select a payment method',
    required: true,
    options: [
      { label: 'Credit Card', value: 'credit' },
      { label: 'PayPal', value: 'paypal' },
      { label: 'Bank Transfer', value: 'bank' },
    ],
  },
};

export const RadioGroupDisabled: StoryObj<typeof radioGroupMeta> = {
  name: 'Disabled',
  args: {
    label: 'Subscription plan (unavailable)',
    name: 'plan',
    disabled: true,
    helperText: 'Feature not available in your region',
    options: [
      { label: 'Basic', value: 'basic' },
      { label: 'Pro', value: 'pro' },
      { label: 'Enterprise', value: 'enterprise' },
    ],
  },
};

export const RadioGroupSizes: StoryObj<typeof radioGroupMeta> = {
  name: 'All Sizes',
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
      <RadioGroup
        label="Small"
        name="size-small"
        size="small"
        options={[
          { label: 'Option 1', value: 'opt1' },
          { label: 'Option 2', value: 'opt2' },
        ]}
      />
      <RadioGroup
        label="Medium"
        name="size-medium"
        size="medium"
        options={[
          { label: 'Option 1', value: 'opt1' },
          { label: 'Option 2', value: 'opt2' },
        ]}
      />
      <RadioGroup
        label="Large"
        name="size-large"
        size="large"
        options={[
          { label: 'Option 1', value: 'opt1' },
          { label: 'Option 2', value: 'opt2' },
        ]}
      />
    </div>
  ),
};

export const RadioGroupInteractive: StoryObj<typeof radioGroupMeta> = {
  name: 'Interactive',
  render: () => {
    const [selectedValue, setSelectedValue] = useState<string>('');
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <RadioGroup
          label="Choose your plan"
          name="interactive-plan"
          value={selectedValue}
          onChange={setSelectedValue}
          helperText={selectedValue ? `You selected: ${selectedValue}` : 'Please make a selection'}
          options={[
            { label: 'Basic - Free forever', value: 'basic' },
            { label: 'Pro - $9/month', value: 'pro' },
            { label: 'Enterprise - $29/month', value: 'enterprise' },
          ]}
        />
      </div>
    );
  },
};

// Combined showcase
export const ToggleShowcase: StoryObj<typeof radioGroupMeta> = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'flex-start', padding: '1rem' }}>
      <div>
        <h3>Switches</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Switch label="Enable notifications" />
          <Switch label="Dark mode" checked />
          <Switch label="Auto-save" size="small" />
          <Switch label="Sync across devices" disabled />
        </div>
      </div>

      <div>
        <h3>Checkboxes</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Checkbox label="Accept terms and conditions" />
          <Checkbox label="Subscribe to newsletter" checked />
          <Checkbox label="Select all" indeterminate />
          <Checkbox label="Remember me" size="small" />
        </div>
      </div>

      <div>
        <h3>Radio Groups</h3>
        <RadioGroup
          label="Preferred contact method"
          name="contact"
          options={[
            { label: 'Email', value: 'email' },
            { label: 'Phone', value: 'phone' },
            { label: 'SMS', value: 'sms' },
          ]}
        />
      </div>
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
};
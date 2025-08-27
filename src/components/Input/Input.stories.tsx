import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input, Textarea } from './Input';
import { FiUser, FiMail, FiDollarSign, FiPhone } from 'react-icons/fi';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A versatile input component supporting various types, states, sizes, and icons. Includes built-in password visibility toggle and accessibility features.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'The size of the input',
    },
    state: {
      control: 'select',
      options: ['default', 'error', 'success'],
      description: 'The visual state of the input',
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'search', 'tel', 'url', 'number'],
      description: 'The type of input',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Whether the input should take up the full width of its container',
    },
    required: {
      control: 'boolean',
      description: 'Whether the field is required',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the input is disabled',
    },
    multiline: {
      control: 'boolean',
      description: 'Whether this is a textarea variant',
    },
    label: {
      control: 'text',
      description: 'The label for the input field',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text for the input',
    },
    helperText: {
      control: 'text',
      description: 'Helper text to display below the input',
    },
  },
  args: {
    label: 'Label',
    placeholder: 'Enter text...',
    size: 'medium',
    state: 'default',
    fullWidth: false,
    required: false,
    disabled: false,
    multiline: false,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic variants
export const Default: Story = {
  args: {
    label: 'Name',
    placeholder: 'Enter your name',
  },
};

export const WithValue: Story = {
  args: {
    label: 'Name',
    defaultValue: 'John Doe',
  },
};

export const Required: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    type: 'email',
    required: true,
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter username',
    helperText: 'Must be at least 3 characters long',
  },
};

// States
export const ErrorState: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    type: 'email',
    state: 'error',
    helperText: 'Please enter a valid email address',
    defaultValue: 'invalid-email',
  },
};

export const SuccessState: Story = {
  args: {
    label: 'Password',
    type: 'password',
    state: 'success',
    helperText: 'Password meets all requirements',
    defaultValue: 'SecurePassword123!',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    placeholder: 'Cannot type here',
    disabled: true,
  },
};

// Sizes
export const Small: Story = {
  args: {
    label: 'Small Input',
    placeholder: 'Small size',
    size: 'small',
  },
};

export const Medium: Story = {
  args: {
    label: 'Medium Input',
    placeholder: 'Medium size (default)',
    size: 'medium',
  },
};

export const Large: Story = {
  args: {
    label: 'Large Input',
    placeholder: 'Large size',
    size: 'large',
  },
};

// Input types
export const PasswordInput: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
    helperText: 'Click the eye icon to toggle visibility',
  },
};

export const SearchInput: Story = {
  args: {
    label: 'Search',
    type: 'search',
    placeholder: 'Search for something...',
    helperText: 'Search icon is automatically added',
  },
};

export const EmailInput: Story = {
  args: {
    label: 'Email Address',
    type: 'email',
    placeholder: 'Enter your email',
  },
};

export const NumberInput: Story = {
  args: {
    label: 'Age',
    type: 'number',
    placeholder: '0',
    min: 0,
    max: 120,
  },
};

// With Icons
export const WithLeftIcon: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter username',
    leftIcon: <FiUser />,
  },
};

export const WithRightIcon: Story = {
  args: {
    label: 'Price',
    placeholder: '0.00',
    type: 'number',
    rightIcon: <FiDollarSign />,
  },
};

export const EmailWithIcon: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    type: 'email',
    leftIcon: <FiMail />,
  },
};

export const PhoneWithIcon: Story = {
  args: {
    label: 'Phone Number',
    placeholder: '+1 (555) 123-4567',
    type: 'tel',
    leftIcon: <FiPhone />,
  },
};

// Full width
export const FullWidth: Story = {
  args: {
    label: 'Full Width Input',
    placeholder: 'This input takes the full width',
    fullWidth: true,
  },
  parameters: {
    layout: 'padded',
  },
};

// Textarea stories
export const TextareaBasic: Story = {
  args: {
    label: 'Message',
    placeholder: 'Enter your message...',
    multiline: true,
    rows: 4,
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic textarea for multi-line text input.',
      },
    },
  },
};

export const TextareaWithError: Story = {
  args: {
    label: 'Feedback',
    placeholder: 'Please provide your feedback...',
    multiline: true,
    rows: 6,
    state: 'error',
    helperText: 'Feedback must be at least 10 characters long',
    defaultValue: 'Too short',
  },
};

// Showcase all sizes
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px' }}>
      <Input label="Small" placeholder="Small input" size="small" />
      <Input label="Medium" placeholder="Medium input" size="medium" />
      <Input label="Large" placeholder="Large input" size="large" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'All input sizes displayed together for comparison.',
      },
    },
  },
};

// Showcase all states
export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px' }}>
      <Input 
        label="Default State" 
        placeholder="Default input" 
        state="default"
      />
      <Input 
        label="Error State" 
        placeholder="Error input" 
        state="error"
        helperText="This field has an error"
        defaultValue="Invalid value"
      />
      <Input 
        label="Success State" 
        placeholder="Success input" 
        state="success"
        helperText="This field is valid"
        defaultValue="Valid value"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'All input states displayed together for comparison.',
      },
    },
  },
};

// Interactive form example
export const FormExample: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '400px' }}>
      <Input 
        label="First Name" 
        placeholder="Enter your first name"
        leftIcon={<FiUser />}
        required
      />
      <Input 
        label="Email Address" 
        placeholder="Enter your email"
        type="email"
        leftIcon={<FiMail />}
        required
      />
      <Input 
        label="Password" 
        placeholder="Create a password"
        type="password"
        required
        helperText="Must be at least 8 characters long"
      />
      <Input 
        label="Search" 
        placeholder="Search for something..."
        type="search"
      />
      <Textarea 
        label="Bio" 
        placeholder="Tell us about yourself..."
        rows={4}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Example of how inputs work together in a form.',
      },
    },
  },
};

// Interactive playground
export const Playground: Story = {
  args: {
    label: 'Interactive Input',
    placeholder: 'Customize me!',
    leftIcon: <FiUser />,
    helperText: 'Use the controls to experiment with different configurations',
  },
  parameters: {
    docs: {
      description: {
        story: 'Use the controls below to experiment with different input configurations.',
      },
    },
  },
};
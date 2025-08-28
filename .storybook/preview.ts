import type { Preview } from '@storybook/react-vite'
import '../src/tokens/index.css'

// Enhanced reset and background styling
const style = document.createElement('style')
style.innerHTML = `
  * {
    box-sizing: border-box;
  }
  
  body {
    margin: 0;
    padding: 0;
    font-family: var(--font-family-sans, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: var(--color-surface, #f9fafb);
    color: var(--color-text, #111827);
    transition: background-color 0.3s ease, color 0.3s ease;
  }
  
  /* Storybook canvas background */
  .sb-show-main {
    background-color: var(--color-surface, #f9fafb) !important;
  }
  
  /* Story wrapper background */
  .sb-story {
    background-color: var(--color-surface, #f9fafb);
    min-height: 100vh;
  }
  
  /* Enhance focus indicators */
  *:focus {
    outline-offset: 2px;
  }
`
document.head.appendChild(style)

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        {
          name: 'light',
          value: '#f9fafb',
        },
        {
          name: 'white',
          value: '#ffffff',
        },
        {
          name: 'dark',
          value: '#111827',
        },
        {
          name: 'slate',
          value: '#1e293b',
        },
      ],
    },
  },
  globalTypes: {
    darkMode: {
      description: 'Dark mode',
      defaultValue: false,
      toolbar: {
        title: 'Dark mode',
        icon: 'moon',
        items: [
          { value: false, title: 'Light mode', icon: 'sun' },
          { value: true, title: 'Dark mode', icon: 'moon' },
        ],
      },
    },
  },
};

export default preview;
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modal, ModalFooter } from './Modal';
import { Button } from '../Button';
import { useState } from 'react';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Modal</Button>
        <Modal open={open} onClose={() => setOpen(false)} title="Example Modal">
          <p>This is the modal content. You can put anything here.</p>
        </Modal>
      </>
    );
  },
};

export const WithFooter: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Modal with Footer</Button>
        <Modal open={open} onClose={() => setOpen(false)} title="Confirm Action">
          <p>Are you sure you want to delete this item? This action cannot be undone.</p>
          <ModalFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={() => setOpen(false)}>Delete</Button>
          </ModalFooter>
        </Modal>
      </>
    );
  },
};

export const Sizes: Story = {
  render: () => {
    const [openSmall, setOpenSmall] = useState(false);
    const [openMedium, setOpenMedium] = useState(false);
    const [openLarge, setOpenLarge] = useState(false);
    
    return (
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Button onClick={() => setOpenSmall(true)}>Small Modal</Button>
        <Button onClick={() => setOpenMedium(true)}>Medium Modal</Button>
        <Button onClick={() => setOpenLarge(true)}>Large Modal</Button>
        
        <Modal open={openSmall} onClose={() => setOpenSmall(false)} title="Small Modal" size="small">
          <p>This is a small modal.</p>
        </Modal>
        
        <Modal open={openMedium} onClose={() => setOpenMedium(false)} title="Medium Modal" size="medium">
          <p>This is a medium modal (default size).</p>
        </Modal>
        
        <Modal open={openLarge} onClose={() => setOpenLarge(false)} title="Large Modal" size="large">
          <p>This is a large modal with more content space.</p>
        </Modal>
      </div>
    );
  },
};
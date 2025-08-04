import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import type { ButtonProps } from "./Button";
import { FaPlus } from "react-icons/fa6";

const meta: Meta<typeof Button> = {
  title: "Design System/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    onClick: { action: "clicked" },
    variant: {
      control: "select",
      options: ["magen", "effecta", "harmony", "secondary", "outline", "text"],
    },
    size: {
      control: "select",
      options: ["regular", "small"],
    },
    state: {
      control: "select",
      options: ["active", "hover", "pressed", "disabled"],
    },
    iconPosition: {
      control: "radio",
      options: ["left", "right"],
    },
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Playground: Story = {
  args: {
    children: "כפתור",
    variant: "magen",
    size: "regular",
    state: "active",
    icon: undefined,
    iconPosition: "right",
    disabled: false,
  },
};

export const AllVariants: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {["magen", "effecta", "harmony", "secondary", "outline", "text"].map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Button {...args} variant={variant as ButtonProps["variant"]} children={variant} />
          <Button {...args} variant={variant as ButtonProps["variant"]} icon={<FaPlus />} children={variant + " +"} iconPosition="right" />
          <Button {...args} variant={variant as ButtonProps["variant"]} size="small" children={variant} />
          <Button {...args} variant={variant as ButtonProps["variant"]} size="small" icon={<FaPlus />} children={variant + " +"} iconPosition="right" />
          <Button {...args} variant={variant as ButtonProps["variant"]} icon={<FaPlus />} aria-label={variant + " icon"} />
          <Button {...args} variant={variant as ButtonProps["variant"]} size="small" icon={<FaPlus />} aria-label={variant + " small icon"} />
        </div>
      ))}
    </div>
  ),
  args: {
    state: "active",
  },
};

export const States: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {["active", "hover", "pressed", "disabled"].map((state) => (
        <div key={state} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Button {...args} state={state as ButtonProps["state"]} children={state} />
          <Button {...args} state={state as ButtonProps["state"]} icon={<FaPlus />} children={state + " +"} iconPosition="right" />
          <Button {...args} state={state as ButtonProps["state"]} size="small" children={state} />
          <Button {...args} state={state as ButtonProps["state"]} size="small" icon={<FaPlus />} children={state + " +"} iconPosition="right" />
          <Button {...args} state={state as ButtonProps["state"]} icon={<FaPlus />} aria-label={state + " icon"} />
          <Button {...args} state={state as ButtonProps["state"]} size="small" icon={<FaPlus />} aria-label={state + " small icon"} />
        </div>
      ))}
    </div>
  ),
  args: {
    variant: "magen",
  },
};

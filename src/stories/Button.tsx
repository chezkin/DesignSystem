import "./button.css";
import React from "react";
import classNames from "classnames";

export type ButtonVariant =
  | "magen"
  | "effecta"
  | "harmony"
  | "secondary"
  | "outline"
  | "text";

export type ButtonSize = "regular" | "small";

export type ButtonState = "active" | "hover" | "pressed" | "disabled";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  state?: ButtonState;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  children?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "magen",
  size = "regular",
  state = "active",
  icon,
  iconPosition = "right",
  children,
  disabled,
  ...rest
}) => {
  const isDisabled = disabled || state === "disabled";
  return (
    <button
      className={classNames(
        "storybook-button",
        `storybook-button--${variant}`,
        `storybook-button--${size}`,
        `storybook-button--${state}`,
        { "storybook-button--icon": !!icon && !children }
      )}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      {...rest}
    >
      {icon && iconPosition === "left" && (
        <span className="storybook-button__icon storybook-button__icon--left">{icon}</span>
      )}
      {children && <span className="storybook-button__text">{children}</span>}
      {icon && iconPosition === "right" && (
        <span className="storybook-button__icon storybook-button__icon--right">{icon}</span>
      )}
    </button>
  );
};


import type { ComponentPropsWithoutRef } from "react";

type ButtonStyleProps = {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
};

type ButtonProps = ButtonStyleProps & (
  | ({ as?: "button" } & ComponentPropsWithoutRef<"button">)
  | ({ as: "a"; href: string } & ComponentPropsWithoutRef<"a">)
);

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const classes = `button button--${variant} button--${size} ${className}`;

  if (props.as === "a") {
    const { as: Element, ...attributes } = props;
    return <Element {...attributes} className={classes} />;
  }

  const { as: Element = "button", type = "button", ...attributes } = props;
  return <Element {...attributes} type={type} className={classes} />;
}

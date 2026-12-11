import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

export type AvatarStatus = "online" | "busy" | "away" | "offline";

export type AvatarShape = "circle" | "rounded" | "square";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "teal" | "danger";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

export type BaseHTMLAttributes = Omit<
  ButtonHTMLAttributes<HTMLButtonElement> & AnchorHTMLAttributes<HTMLAnchorElement>,
  "onClick"
>;

export type CardVariant = "default" | "elevated" | "outlined" | "interactive" | "gradient";

export type CardPadding = "none" | "sm" | "md" | "lg";

export type EmptyStateSize = "sm" | "md" | "lg";

export type ErrorStateSize = "sm" | "md" | "lg";

export type FormInputSize = "sm" | "md" | "lg";

export type InputSize = "sm" | "md" | "lg";

export type ModalSize = "sm" | "md" | "lg" | "xl" | "full";

export type SelectSize = "sm" | "md" | "lg";

export interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

export type SkeletonVariant = "text" | "circular" | "rectangular" | "rounded";

export type TabsVariant = "line" | "pills" | "enclosed";

export type TabsSize = "sm" | "md" | "lg";

export interface TabItem {
  id: string;
  label: ReactNode;
  count?: number | string;
  icon?: ReactNode;
  badge?: ReactNode;
  content?: ReactNode;
  disabled?: boolean;
}

export interface TabsContextValue {
  activeTab: string;
  setActiveTab: (id: string) => void;
  variant: TabsVariant;
  size: TabsSize;
  baseId: string;
}

export type TagVariant =
  "primary" | "teal" | "neutral" | "success" | "warning" | "danger" | "outline";

export type TagSize = "sm" | "md" | "lg";

export type TooltipPosition = "top" | "bottom" | "left" | "right";

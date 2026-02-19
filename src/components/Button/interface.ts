export interface IButton {
  ariaLabel?: string;
  className: string;
  children: React.ReactNode;
  onClick: () => void;
}

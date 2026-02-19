import type { IButton } from './interface';

export const Button = ({ ariaLabel, className, children, onClick }: IButton) => {
  return (
    <button className={className} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </button>
  );
};

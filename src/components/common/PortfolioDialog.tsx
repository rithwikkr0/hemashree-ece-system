import { useLayoutEffect, useRef, type ReactNode } from 'react';

interface PortfolioDialogProps {
  label: string;
  className: string;
  onClose: () => void;
  dismissOnBackdrop?: boolean;
  children: ReactNode;
}

export const PortfolioDialog = ({
  label,
  className,
  onClose,
  dismissOnBackdrop = false,
  children,
}: PortfolioDialogProps) => {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={className}
      data-lenis-prevent
      onCancel={(event) => {
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (dismissOnBackdrop && event.target === event.currentTarget) onClose();
      }}
    >
      {children}
    </dialog>
  );
};

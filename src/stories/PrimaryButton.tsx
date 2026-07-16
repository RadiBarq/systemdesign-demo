import './primary-button.css';

export interface PrimaryButtonProps {
  /** Button label */
  label: string;
  /** Size variant — large: 56px, medium: 44px (Figma: Size) */
  size?: 'large' | 'medium';
  /** Disabled state (Figma: State=disabled) */
  disabled?: boolean;
  /** Loading state — shows spinner, hides label (Figma: State=loading) */
  loading?: boolean;
  /** Leading icon (Figma: Icon=true) */
  icon?: boolean;
  /** Stretch to fill the container width */
  fullWidth?: boolean;
  /** Click handler */
  onClick?: () => void;
}

/**
 * Primary Button — the main call to action.
 *
 * Mirrors the Figma component `Button` (Type=primary):
 * pill shape, 16px label, 8px gap, 16/10px padding, 56/44px heights.
 */
export const PrimaryButton = ({
  label,
  size = 'large',
  disabled = false,
  loading = false,
  icon = false,
  fullWidth = false,
  ...props
}: PrimaryButtonProps) => (
  <button
    type="button"
    className={[
      'zds-button-primary',
      `zds-button-primary--${size}`,
      loading ? 'zds-button-primary--loading' : '',
      fullWidth ? 'zds-button-primary--full' : '',
    ]
      .filter(Boolean)
      .join(' ')}
    disabled={disabled || loading}
    {...props}
  >
    {loading ? (
      <span className="zds-button-primary__spinner" aria-label="Loading" />
    ) : (
      <>
        {icon && (
          <svg
            className="zds-button-primary__icon"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 0l1.9 6.1L16 8l-6.1 1.9L8 16l-1.9-6.1L0 8l6.1-1.9L8 0z" />
          </svg>
        )}
        {label}
      </>
    )}
  </button>
);

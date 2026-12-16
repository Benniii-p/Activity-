import './Button.css';

/**
 * Button — a reusable button component.
 *
 * Write the styling and behavior once, then reuse it anywhere in the app
 * by passing different props.
 *
 * Props:
 *  - children   : text or elements shown inside the button
 *  - variant    : 'primary' | 'secondary' | 'danger' | 'outline'  (default 'primary')
 *  - size       : 'small' | 'medium' | 'large'                      (default 'medium')
 *  - icon       : optional element/emoji shown before the text
 *  - fullWidth  : stretch the button to fill its container
 *  - disabled   : disable the button
 *  - type       : HTML button type ('button' | 'submit' | 'reset')
 *  - onClick    : function called when the button is clicked
 *  - ...rest    : any other attribute (aria-label, title, etc.) is passed through
 */
function Button({
  children,
  variant = 'primary',
  size = 'medium',
  icon = null,
  fullWidth = false,
  disabled = false,
  type = 'button',
  onClick,
  ...rest
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {icon && <span className="btn__icon">{icon}</span>}
      {children}
    </button>
  );
}

export default Button;

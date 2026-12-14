import './Button.scss'

const BASE_VARIANTS = new Set([
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'info',
  'light',
  'dark',
])

const VALID_SIZES = new Set(['sm', 'md', 'lg'])
const VALID_TAGS = new Set(['button', 'a', 'input'])
const VALID_ICON_POSITIONS = new Set(['left', 'right'])

function resolveVariant(variant, color, outline) {
  const raw = variant ?? color ?? 'primary'

  if (typeof raw === 'string' && raw.startsWith('outline-')) {
    const base = raw.slice('outline-'.length)
    return {
      resolvedColor: BASE_VARIANTS.has(base) ? base : 'primary',
      isOutline: true,
    }
  }

  return {
    resolvedColor: BASE_VARIANTS.has(raw) ? raw : 'primary',
    isOutline: Boolean(outline),
  }
}

function Button({
  variant,
  color,
  size = 'md',
  tag = 'button',
  type = 'button',
  outline = false,
  disabled = false,
  loading = false,
  active = false,
  pressed,
  fullWidth = false,
  rounded = false,
  pill = false,
  icon = null,
  iconPosition = 'left',
  href = '#',
  value,
  title,
  className = '',
  onClick,
  children,
  ref,
  ...rest
}) {
  const { resolvedColor, isOutline } = resolveVariant(variant, color, outline)
  const resolvedSize = VALID_SIZES.has(size) ? size : 'md'
  const resolvedTag = VALID_TAGS.has(tag) ? tag : 'button'
  const resolvedIconPosition = VALID_ICON_POSITIONS.has(iconPosition)
    ? iconPosition
    : 'left'

  const isDisabled = Boolean(disabled || loading)
  const hasChildren =
    children !== undefined && children !== null && children !== ''
  const isIconOnly = Boolean((icon || loading) && !hasChildren)

  const classes = [
    'ui-btn',
    `ui-btn--${resolvedColor}`,
    `ui-btn--${resolvedSize}`,
    isOutline && 'ui-btn--outline',
    fullWidth && 'ui-btn--full-width',
    rounded && !pill && 'ui-btn--rounded',
    pill && 'ui-btn--pill',
    active && 'ui-btn--active',
    pressed && 'ui-btn--pressed',
    loading && 'ui-btn--loading',
    isDisabled && 'ui-btn--disabled',
    isIconOnly && 'ui-btn--icon-only',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const handleClick = (event) => {
    if (isDisabled) {
      event.preventDefault()
      event.stopPropagation()
      return
    }
    onClick?.(event)
  }

  const ariaPressed =
    rest['aria-pressed'] ?? (typeof pressed === 'boolean' ? pressed : undefined)

  if (resolvedTag === 'input') {
    const inputValue =
      value ??
      (typeof children === 'string' || typeof children === 'number'
        ? children
        : '')

    return (
      <input
        ref={ref}
        type={type}
        value={inputValue}
        title={title}
        className={classes}
        disabled={isDisabled}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        aria-pressed={ariaPressed}
        onClick={handleClick}
        {...rest}
      />
    )
  }

  const content = (
    <>
      {loading && <span className="ui-btn__spinner" aria-hidden="true" />}
      {!loading && icon && resolvedIconPosition === 'left' && (
        <span className="ui-btn__icon ui-btn__icon--left" aria-hidden="true">
          {icon}
        </span>
      )}
      {hasChildren && <span className="ui-btn__label">{children}</span>}
      {!loading && icon && resolvedIconPosition === 'right' && (
        <span className="ui-btn__icon ui-btn__icon--right" aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  )

  if (resolvedTag === 'a') {
    return (
      <a
        ref={ref}
        href={isDisabled ? undefined : href}
        role="button"
        title={title}
        className={classes}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        aria-pressed={ariaPressed}
        tabIndex={isDisabled ? -1 : rest.tabIndex}
        onClick={handleClick}
        {...rest}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      ref={ref}
      type={type}
      title={title}
      className={classes}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-pressed={ariaPressed}
      onClick={handleClick}
      {...rest}
    >
      {content}
    </button>
  )
}

export default Button

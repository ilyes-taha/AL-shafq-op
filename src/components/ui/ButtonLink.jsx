import { Link } from 'react-router-dom';
import Icon from './Icon';
import cx from '../../utils/cx';

const BASE =
  'inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary min-h-[44px]';

const VARIANTS = {
  primary:
    'bg-primary text-on-primary border border-secondary/40 hover:bg-surface-container hover:border-secondary',
  secondary:
    'bg-transparent text-on-surface border border-outline hover:bg-surface-container-low hover:border-secondary',
  onPaper:
    'bg-primary text-on-primary border border-secondary/40 hover:bg-earthy-brown hover:border-earthy-brown',
  onPaperOutline:
    'bg-transparent text-on-paper-cream border border-on-paper-cream/40 hover:bg-on-paper-cream/10 hover:border-on-paper-cream',
};

/**
 * Button-styled link used across the site. Internal `to` paths use React
 * Router; `href` renders a plain anchor (hash anchors, mailto, external).
 */
export default function ButtonLink({
  to,
  href,
  variant = 'primary',
  icon = false,
  iconName = 'arrow_forward',
  children,
  className = '',
  ...rest
}) {
  const classes = cx(BASE, VARIANTS[variant] || VARIANTS.primary, className);
  const content = (
    <>
      <span className="font-label text-label-lg uppercase">{children}</span>
      {icon && <Icon name={iconName} className="text-[18px]" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  );
}

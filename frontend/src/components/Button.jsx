import Icon from './Icon';

export default function Button({ children, variant = 'primary', icon, full, ...props }) {
  return (
    <button className={`btn btn-${variant}${full ? ' btn-full' : ''}`} {...props}>
      {icon && <Icon name={icon} size={16} />}
      {children}
    </button>
  );
}

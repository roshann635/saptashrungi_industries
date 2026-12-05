import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const variants = {
  primary: 'bg-espresso text-ivory hover:bg-forest-dark shadow-sm hover:shadow-md',
  secondary: 'border border-espresso/75 text-espresso hover:bg-espresso hover:text-ivory',
  wood: 'bg-brass text-ivory hover:bg-[#9D7943] shadow-sm hover:shadow-md',
  brass: 'bg-brass text-ivory hover:bg-[#9D7943] shadow-sm hover:shadow-md',
  forest: 'bg-forest text-white hover:bg-forest-dark shadow-sm hover:shadow-md',
  ghost: 'text-espresso hover:bg-taupe/40',
};

const sizes = {
  sm: 'px-4 py-2 text-xs sm:text-sm gap-1.5',
  md: 'px-6 py-2.5 text-sm gap-2',
  lg: 'px-7 py-3.5 text-sm sm:text-base gap-2.5',
};

const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon: Icon,
  iconRight: IconRight,
  to,
  href,
  className = '',
  ...props
}, ref) => {
  const baseClasses = `
    inline-flex items-center justify-center font-body font-semibold rounded-xl
    transition-all duration-200 cursor-pointer
    disabled:opacity-50 disabled:cursor-not-allowed
    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass
    ${variants[variant] || variants.primary} ${sizes[size]} ${className}
  `.trim();

  const content = (
    <>
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : Icon ? (
        <Icon className="w-4 h-4" />
      ) : null}
      {children}
      {IconRight && !loading && <IconRight className="w-4 h-4" />}
    </>
  );

  const motionProps = {
    whileHover: disabled || loading ? {} : { y: -1 },
    whileTap: disabled || loading ? {} : { scale: 0.98 },
    transition: { type: 'spring', stiffness: 420, damping: 24 },
  };

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} ref={ref} className={baseClasses} {...props}>
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <a href={href} ref={ref} className={baseClasses} target="_blank" rel="noopener noreferrer" {...props}>
          {content}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button
      ref={ref}
      className={baseClasses}
      disabled={disabled || loading}
      {...motionProps}
      {...props}
    >
      {content}
    </motion.button>
  );
});

Button.displayName = 'Button';

export default Button;

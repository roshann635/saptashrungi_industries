import { motion } from 'framer-motion';

const SectionHeading = ({
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}) => {
  const alignClasses = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`flex flex-col ${alignClasses} mb-10 md:mb-14 ${className}`}
    >
      {subtitle && (
        <span
          className={`text-xs font-bold tracking-[0.2em] uppercase mb-2.5 ${
            light ? 'text-brass-light' : 'text-brass'
          }`}
        >
          {subtitle}
        </span>
      )}
      <h2
        className={`font-heading text-3xl md:text-4xl lg:text-[2.65rem] font-bold tracking-tight ${
          light ? 'text-ivory' : 'text-espresso'
        }`}
      >
        {title}
      </h2>
      <div className={`mt-4 h-[2px] w-14 rounded-full ${light ? 'bg-brass-light' : 'bg-brass'}`} />
    </motion.div>
  );
};

export default SectionHeading;

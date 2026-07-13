import { motion } from 'motion/react';

/**
 * Reusable dynamic Section Heading component
 * Features dynamic sizing, multi-alignment support, and entrance animations.
 */
export default function SectionHeading({ 
  title, 
  subtitle, 
  align = 'center',
  size = 'lg', // 'sm' | 'md' | 'lg' | 'xl'
  animate = true
}) {
  const alignmentClass = 
    align === 'left' ? 'text-left items-start md:items-start' : 
    align === 'right' ? 'text-right items-end md:items-end' : 
    'text-center items-center mx-auto';

  const sizeClasses = {
    sm: 'text-lg md:text-xl',
    md: 'text-xl md:text-3xl',
    lg: 'text-2xl md:text-4xl',
    xl: 'text-3xl md:text-5xl'
  };

  const borderClass = align === 'right' ? 'order-last' : '';

  const headingContent = (
    <div className="flex items-center gap-3">
      {align !== 'right' && (
        <span className="w-1.5 h-8 bg-sky-500 rounded-full flex-shrink-0 animate-pulse" />
      )}
      <h2 className={`font-sans font-bold tracking-tight text-slate-100 uppercase ${sizeClasses[size] || sizeClasses.lg}`}>
        {title}
      </h2>
      {align === 'right' && (
        <span className="w-1.5 h-8 bg-sky-500 rounded-full flex-shrink-0 animate-pulse" />
      )}
    </div>
  );

  const containerClasses = `flex flex-col space-y-3 ${alignmentClass} mb-12 relative z-10`;

  if (!animate) {
    return (
      <div className={containerClasses}>
        {headingContent}
        {subtitle && (
          <p className="text-xs md:text-sm text-slate-400 font-mono tracking-wider max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <motion.div 
      className={containerClasses}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {headingContent}
      {subtitle && (
        <motion.p 
          className="text-xs md:text-sm text-slate-400 font-mono tracking-wider max-w-2xl leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}


import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
  className?: string;
}

const SectionHeading = ({ title, subtitle, center = true, light = false, className }: SectionHeadingProps) => {
  return (
    <div className={cn("mb-12 space-y-4", center && "text-center", className)}>
      {subtitle && (
        <motion.span 
          className={cn("text-secondary font-medium tracking-widest text-sm uppercase block", light && "text-orange-300")}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2 
        className={cn("text-3xl md:text-4xl font-bold font-serif", light ? "text-white" : "text-primary")}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        {title}
      </motion.h2>
      <motion.div 
        className={cn("h-1 w-20 bg-secondary rounded-full mt-4", center && "mx-auto")}
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
      />
    </div>
  );
};

export default SectionHeading;

import { motion } from 'framer-motion';

export const ease = [0.22, 0.61, 0.36, 1];

/** Fades content in once as it scrolls into view. */
export default function Reveal({ as = 'div', delay = 0, y = 22, className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.95, delay, ease }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

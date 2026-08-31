import { motion, useReducedMotion } from 'framer-motion';
import { revealGroup, revealItem, VIEWPORT } from '../lib/motion';

/**
 * Wraps a group of children so they reveal in sequence on scroll-into-view.
 * Children must be <Reveal.Item> to take part in the stagger.
 */
export default function Reveal({ children, stagger, className, as = 'div', ...rest }) {
  const reduced = useReducedMotion();
  const Tag = motion[as] || motion.div;

  return (
    <Tag
      className={className}
      variants={revealGroup(reduced, stagger)}
      initial="hidden"
      whileInView="shown"
      viewport={VIEWPORT}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function Item({ children, className, as = 'div', ...rest }) {
  const reduced = useReducedMotion();
  const Tag = motion[as] || motion.div;

  return (
    <Tag className={className} variants={revealItem(reduced)} {...rest}>
      {children}
    </Tag>
  );
}

Reveal.Item = Item;

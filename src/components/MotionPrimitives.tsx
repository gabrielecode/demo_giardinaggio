import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

// Consistent "Premium" easing curves — zero overshoot, graceful deceleration
export const PREMIUM_EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];
export const ENTRANCE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EXIT_EASE: [number, number, number, number] = [0.7, 0, 0.84, 0];
export const SUCCESS_BACK_EASE: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  offsetY?: number;
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  offsetY = 18,
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: offsetY }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: prefersReduced ? 0.2 : 0.48,
        delay: prefersReduced ? 0 : Math.min(delay, 0.36),
        ease: ENTRANCE_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ActionPillButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit';
  className?: string;
  disabled?: boolean;
}

export function ActionPillButton({
  label,
  onClick,
  href,
  type = 'button',
  className = '',
  disabled = false,
}: ActionPillButtonProps) {
  const prefersReduced = useReducedMotion();

  const innerContent = (
    <>
      <span className="text-[15px] font-medium tracking-[-0.005em] text-white whitespace-nowrap shrink-0">
        {label}
      </span>
      <span
        className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-1"
        aria-hidden="true"
      >
        <ArrowRight className="w-4 h-4 text-white" strokeWidth={1.6} />
      </span>
    </>
  );

  const sharedClasses =
    `group inline-flex items-center justify-between gap-4 h-[60px] rounded-[50px] px-7 sm:px-8 ` +
    `bg-[#39d174] hover:bg-[#2fb864] text-white cursor-pointer ` +
    `transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39d174] ` +
    `disabled:opacity-60 disabled:cursor-not-allowed ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        whileTap={prefersReduced ? undefined : { scale: 0.97 }}
        transition={{ duration: 0.12, ease: PREMIUM_EASE }}
        className={sharedClasses}
      >
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={prefersReduced || disabled ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.12, ease: PREMIUM_EASE }}
      className={sharedClasses}
    >
      {innerContent}
    </motion.button>
  );
}

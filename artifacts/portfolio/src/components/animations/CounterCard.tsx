import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface CounterCardProps {
  target: number;
  label: string;
  suffix?: string;
  decimals?: number;
}

export function CounterCard({ target, label, suffix = "", decimals = 0 }: CounterCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  const [hasStarted, setHasStarted] = useState(false);
  const springValue = useSpring(0, {
    damping: 50,
    stiffness: 100,
    mass: 1,
  });

  useEffect(() => {
    if (isInView && !hasStarted) {
      setHasStarted(true);
      springValue.set(target);
    }
  }, [isInView, hasStarted, target, springValue]);

  const displayValue = useTransform(springValue, (current) => {
    return current.toFixed(decimals) + suffix;
  });

  return (
    <motion.div
      ref={ref}
      whileHover={{ scale: 1.02 }}
      className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:glow-blue transition-all duration-300"
    >
      <motion.span className="text-4xl font-heading font-bold text-white mb-2 tracking-tight group-hover:text-primary transition-colors">
        {displayValue}
      </motion.span>
      <span className="text-muted text-sm font-medium uppercase tracking-wider">{label}</span>
    </motion.div>
  );
}

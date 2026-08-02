import { motion } from "framer-motion";

interface SectionBackdropProps {
  src: string;
  alt: string;
  className?: string;
  overlay?: string;
}

/**
 * Full-bleed background image with a dark gradient overlay for readability.
 */
export default function SectionBackdrop({
  src,
  alt,
  className = "",
  overlay = "linear-gradient(180deg, rgba(5,5,5,0.86) 0%, rgba(5,5,5,0.7) 50%, rgba(5,5,5,0.92) 100%)",
}: SectionBackdropProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className={`pointer-events-none absolute inset-0 -z-10 ${className}`}
      aria-hidden
    >
      <img src={src} alt={alt} className="h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0" style={{ background: overlay }} />
    </motion.div>
  );
}

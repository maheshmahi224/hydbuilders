import Image from 'next/image';
import Link from 'next/link';
import logo from '../hydbuilders-logo.jpg';

export function Brand({ className = '' }: { className?: string }) {
  return (
    <Link
      className={`brand-logo ${className}`.trim()}
      href="/"
      aria-label="HydBuilders home"
    >
      <Image
        src={logo}
        alt="HydBuilders Tech Community"
        priority
        sizes="(max-width: 760px) 144px, 176px"
      />
    </Link>
  );
}

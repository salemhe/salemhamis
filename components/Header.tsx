import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="w-full sticky top-0 left-0 z-50 bg-white/70 backdrop-blur-2xl border-b border-neutral-100">
      
      <nav className="container flex items-center justify-center py-4">
        
        <Link href="/" className="flex items-center justify-center">
          <Image
            src="/images/logo-icon.png"
            alt="logo"
            width={90}
            height={90}
            className="object-contain"
            priority
          />
        </Link>

      </nav>

    </header>
  );
}
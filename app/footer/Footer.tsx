import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-black/[.08] dark:border-white/[.12] mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 text-sm text-foreground/80">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="tracking-tight">© {new Date().getFullYear()} Faisal Nurhadi. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="https://github.com" target="_blank" className="hover:opacity-80">GitHub</Link>
            <Link href="https://linkedin.com" target="_blank" className="hover:opacity-80">LinkedIn</Link>
            <Link href="mailto:ahmad.rifai@example.com" className="hover:opacity-80">Email</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}



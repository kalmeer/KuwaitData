import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          {/* Brand */}
          <p className="text-sm font-semibold text-gray-700">
            <span className="text-[#007A3D]">Kuwait</span>
            <span className="text-[#CE1126]">Data</span>{" "}
            <span className="font-normal">&copy; 2026</span>
          </p>

          {/* Links */}
          <nav className="flex gap-6 text-sm text-gray-500">
            <Link
              href="/about"
              className="transition-colors hover:text-[#007A3D]"
            >
              About
            </Link>
            <Link
              href="/about#data-sources"
              className="transition-colors hover:text-[#007A3D]"
            >
              Data Sources
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#007A3D]"
            >
              GitHub
            </a>
          </nav>

          {/* Tagline */}
          <p className="text-xs text-gray-400">
            Built with &hearts; in Kuwait
          </p>
        </div>
      </div>
    </footer>
  );
}

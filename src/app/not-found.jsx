import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="en">
      <body className="bg-white dark:bg-[#0A1628]">
        <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
          {/* Kuwait-themed decorative elements */}
          <div className="relative mb-8">
            {/* Kuwait flag colors as decorative stripes */}
            <div className="flex gap-1 mb-6">
              <div className="h-2 w-16 rounded-full bg-[#007A3D]" />
              <div className="h-2 w-16 rounded-full bg-white border border-gray-200 dark:border-gray-700" />
              <div className="h-2 w-16 rounded-full bg-[#CE1126]" />
            </div>

            {/* 404 number */}
            <h1 className="text-8xl font-extrabold tracking-tight sm:text-9xl">
              <span className="text-[#007A3D]">4</span>
              <span className="text-[#D4AF37]">0</span>
              <span className="text-[#CE1126]">4</span>
            </h1>
          </div>

          {/* Desert illustration */}
          <div className="mb-8">
            <svg
              width="200"
              height="60"
              viewBox="0 0 200 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-[#D4AF37]"
            >
              {/* Sand dunes */}
              <path
                d="M0 60 Q25 20 50 40 Q75 55 100 35 Q125 15 150 40 Q175 55 200 30 V60 Z"
                fill="currentColor"
                opacity="0.2"
              />
              <path
                d="M0 60 Q30 35 60 45 Q90 55 120 40 Q150 25 180 45 Q195 52 200 48 V60 Z"
                fill="currentColor"
                opacity="0.3"
              />
              {/* Kuwait Tower silhouette */}
              <g transform="translate(90, 0)" opacity="0.4">
                <rect x="8" y="10" width="4" height="35" fill="currentColor" rx="1" />
                <circle cx="10" cy="15" r="6" fill="currentColor" />
                <circle cx="10" cy="25" r="4" fill="currentColor" />
              </g>
            </svg>
          </div>

          <h2 className="mb-2 text-2xl font-bold text-gray-800 dark:text-gray-200">
            Page Not Found
          </h2>
          <p className="mb-2 text-xl font-bold text-gray-600 dark:text-gray-400" dir="rtl">
            الصفحة غير موجودة
          </p>

          <p className="mb-8 max-w-md text-sm text-gray-500 dark:text-gray-400">
            The page you are looking for does not exist or has been moved.
            Let us guide you back to the data.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/en"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#007A3D] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#005c2e] hover:shadow-lg"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              Go Home (English)
            </Link>
            <Link
              href="/ar"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#D4AF37] transition-all hover:bg-[#D4AF37] hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              الرئيسية (عربي)
            </Link>
          </div>

          {/* Brand */}
          <div className="mt-12">
            <p className="text-lg font-bold">
              <span className="text-[#007A3D]">Kuwait</span>
              <span className="text-[#D4AF37]">Data</span>
            </p>
          </div>
        </div>
      </body>
    </html>
  );
}

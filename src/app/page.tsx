"use client";

import { categories } from "@/data/verses";

const GITHUB_URL =
  process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      {/* Fixed left sidebar - scrollable nav */}
      <aside
        className="fixed left-0 top-0 z-40 h-screen w-64 flex-shrink-0 border-r border-stone-200 bg-white/90 shadow-sm backdrop-blur-md dark:border-stone-800 dark:bg-stone-900/95"
        aria-label="Section navigation"
      >
        <div className="flex h-full flex-col">
          <div className="border-b border-stone-200 px-4 py-4 dark:border-stone-800">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Contents
            </p>
            <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
              {categories.length} categories
            </p>
          </div>
          <nav
            className="flex-1 overflow-y-auto py-3 px-3"
            style={{ overscrollBehavior: "contain" }}
          >
            <ul className="space-y-0.5">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`#${cat.id}`}
                    className="nav-link text-stone-600 dark:text-stone-400 dark:hover:text-indigo-300"
                  >
                    {cat.titleKo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>

      {/* Main content - offset by sidebar */}
      <div className="pl-64">
        {/* Hero */}
        <header className="relative overflow-hidden border-b border-stone-200 bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 px-8 py-14 text-white shadow-xl dark:border-stone-800">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,.08)_100%)]" />
          <div className="relative mx-auto max-w-4xl text-center">
            <h1 className="text-3xl font-bold tracking-tight drop-shadow sm:text-4xl md:text-5xl">
              KJV & 흠정역
            </h1>
            <p className="mt-2 text-lg font-medium text-white/95 sm:text-xl">
              성령 설교 관련 성경 구절
            </p>
            <p className="mt-3 text-sm text-white/80">
              Holy Spirit sermon — verses in KJV with Korean (흠정역 한글성경전서), by category
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <span className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium backdrop-blur">
                KJV only
              </span>
              <span className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium backdrop-blur">
                15 categories
              </span>
              <span className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium backdrop-blur">
                흠정역 한글
              </span>
            </div>
          </div>
        </header>

        {/* Sections */}
        <main className="mx-auto max-w-5xl px-6 py-10">
          {categories.map((category, index) => (
            <section
              key={category.id}
              id={category.id}
              className="section-card mb-12 rounded-2xl border border-stone-200 bg-white p-0 shadow-md dark:border-stone-800 dark:bg-stone-900"
            >
              <div
                className="rounded-t-2xl border-b border-stone-200 px-5 py-4 dark:border-stone-800"
                style={{
                  background: `linear-gradient(135deg, rgba(99, 102, 241, ${0.08 + index * 0.02}), rgba(168, 85, 247, ${0.06 + index * 0.02}))`,
                }}
              >
                <h2 className="text-xl font-semibold text-stone-800 dark:text-stone-100">
                  {category.title}
                </h2>
                <p className="mt-0.5 text-sm text-stone-600 dark:text-stone-400">
                  {category.titleKo}
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-stone-200 bg-stone-50 dark:border-stone-700 dark:bg-stone-800/50">
                      <th className="w-28 shrink-0 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        Reference
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        KJV
                      </th>
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                        흠정역 (한글)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {category.verses.map((row) => (
                      <tr
                        key={row.ref}
                        className="border-b border-stone-100 last:border-b-0 transition-colors hover:bg-indigo-50/50 dark:border-stone-800 dark:hover:bg-indigo-950/20"
                      >
                        <td className="shrink-0 whitespace-nowrap px-4 py-3 text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                          {row.ref}
                        </td>
                        <td className="px-4 py-3 text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                          {row.kjv}
                        </td>
                        <td className="px-4 py-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                          {row.krv}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </main>

        <footer className="border-t border-stone-200 bg-stone-100/80 px-6 py-5 text-center text-sm text-stone-500 dark:border-stone-800 dark:bg-stone-900/80 dark:text-stone-400">
          KJV only. Korean from 흠정역 한글성경전서. No other sources.
        </footer>
      </div>

      {/* Bottom-right: GitHub link */}
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="github-float fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-stone-900 px-4 py-3 text-sm font-medium text-white shadow-lg transition-all duration-200 hover:bg-indigo-600 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-indigo-500"
        aria-label="View on GitHub"
      >
        <GitHubIcon className="h-5 w-5" />
        <span>GitHub</span>
      </a>
    </div>
  );
}

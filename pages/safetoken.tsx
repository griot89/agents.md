import React from "react";
import Head from "next/head";

export default function SafeTokenPage() {
  return (
    <>
      <Head>
        <title>SafeToken - Crypto Rug Pull Detector</title>
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Work+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="safetoken-page bg-slate-950 text-gray-100 min-h-screen">
        {/* Header */}
        <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight font-heading">
                  SafeToken
                </h1>
                <p className="text-xs text-gray-400">24/7 Rug Pull Protection</p>
              </div>
            </div>
            <nav className="flex items-center gap-6">
              <a href="#" className="text-sm font-medium text-emerald-400">
                Dashboard
              </a>
              <a
                href="#"
                className="text-sm font-medium text-gray-400 hover:text-gray-200"
              >
                Portfolio
              </a>
              <a
                href="#"
                className="text-sm font-medium text-gray-400 hover:text-gray-200"
              >
                Alerts
              </a>
              <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 rounded-lg text-sm font-medium transition">
                Connect Wallet
              </button>
            </nav>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          {/* Hero Section with Search */}
          <div className="mb-12 slide-up">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold mb-3 bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent font-heading">
                Check Any Token in Seconds
              </h2>
              <p className="text-gray-400 text-lg">
                One dashboard. All the checks. Plain English results.
              </p>
            </div>

            <div className="gradient-border max-w-3xl mx-auto">
              <div className="bg-slate-900 rounded-[10px] p-6">
                <div className="flex gap-3 items-center mb-4">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      placeholder="Paste token contract address or search by name..."
                      className="w-full px-4 py-4 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                      <kbd className="px-2 py-1 bg-slate-700 rounded text-xs">
                        ⌘K
                      </kbd>
                    </div>
                  </div>
                  <button className="px-6 py-4 bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 rounded-lg font-medium flex items-center gap-2 transition shadow-lg shadow-emerald-900/50">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                    Scan
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="text-xs text-gray-500">Quick check:</span>
                  <button className="px-3 py-1 bg-slate-800 hover:bg-slate-700 rounded-full text-xs text-gray-300 transition">
                    PEPE (0x6982...)
                  </button>
                  <button className="px-3 py-1 bg-slate-800 hover:bg-slate-700 rounded-full text-xs text-gray-300 transition">
                    SHIB (0x95ad...)
                  </button>
                  <button className="px-3 py-1 bg-slate-800 hover:bg-slate-700 rounded-full text-xs text-gray-300 transition">
                    DOGE (0xba2a...)
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div
            className="grid grid-cols-4 gap-4 mb-12 slide-up"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="glass rounded-xl p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm">Tokens Scanned</span>
                <div className="w-2 h-2 bg-emerald-500 rounded-full monitoring-pulse"></div>
              </div>
              <div className="text-3xl font-bold mb-1">1,247,392</div>
              <div className="text-emerald-400 text-sm">+2,847 today</div>
            </div>

            <div className="glass rounded-xl p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm">Scams Detected</span>
                <div className="w-2 h-2 bg-red-500 rounded-full monitoring-pulse"></div>
              </div>
              <div className="text-3xl font-bold mb-1">84,391</div>
              <div className="text-red-400 text-sm">327 in last 24h</div>
            </div>

            <div className="glass rounded-xl p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm">Users Protected</span>
                <svg
                  className="w-5 h-5 text-blue-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <div className="text-3xl font-bold mb-1">47,203</div>
              <div className="text-blue-400 text-sm">+1,429 this week</div>
            </div>

            <div className="glass rounded-xl p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm">$ Saved</span>
                <svg
                  className="w-5 h-5 text-amber-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div className="text-3xl font-bold mb-1">$12.4M</div>
              <div className="text-amber-400 text-sm">Average save: $263</div>
            </div>
          </div>

          {/* Recent Scans */}
          <div className="slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold mb-1 font-heading">
                  Recent Community Scans
                </h3>
                <p className="text-gray-400 text-sm">
                  Live monitoring across all chains
                </p>
              </div>
              <button className="text-emerald-400 hover:text-emerald-300 text-sm font-medium flex items-center gap-1">
                View all scans
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            <div className="space-y-3">
              {/* Scan Item - SAFE */}
              <div className="glass rounded-xl p-5 hover:bg-slate-800/60 transition cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-7 h-7 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-semibold truncate">SafeMoon V2</h4>
                      <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-xs rounded-full font-medium">
                        SAFE
                      </span>
                      <span className="text-gray-500 text-sm">
                        Score: 92/100
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <svg
                          className="w-4 h-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                          <path
                            fillRule="evenodd"
                            d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        0x9aab...7f3d
                      </span>
                      <span>BSC</span>
                      <span>2 min ago</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium transition">
                      View Details
                    </button>
                  </div>
                </div>
              </div>

              {/* Scan Item - WARNING */}
              <div className="glass rounded-xl p-5 hover:bg-slate-800/60 transition cursor-pointer border-l-4 border-amber-500">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-7 h-7 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                      />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-semibold truncate">MoonDoge 2.0</h4>
                      <span className="px-2 py-0.5 bg-amber-500/20 text-amber-400 text-xs rounded-full font-medium">
                        CAUTION
                      </span>
                      <span className="text-gray-500 text-sm">
                        Score: 45/100
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-amber-400">
                        ⚠️ High sell tax (12%)
                      </span>
                      <span className="text-gray-400">•</span>
                      <span className="text-amber-400">⚠️ Anonymous team</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 bg-amber-600 hover:bg-amber-700 rounded-lg text-sm font-medium transition">
                      Review Risks
                    </button>
                  </div>
                </div>
              </div>

              {/* Scan Item - DANGER */}
              <div className="glass rounded-xl p-5 hover:bg-slate-800/60 transition cursor-pointer border-l-4 border-red-500">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-7 h-7 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-semibold truncate">PumpKing Token</h4>
                      <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-full font-medium">
                        DANGER
                      </span>
                      <span className="text-gray-500 text-sm">
                        Score: 12/100
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-red-400">
                        🚨 Honeypot detected
                      </span>
                      <span className="text-gray-400">•</span>
                      <span className="text-red-400">🚨 Cannot sell</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-medium transition">
                      ⚠️ Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-12 slide-up" style={{ animationDelay: "0.3s" }}>
            <div className="gradient-border">
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[10px] p-8 text-center">
                <h3 className="text-2xl font-bold mb-3 font-heading">
                  Never Get Rugged Again
                </h3>
                <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                  Monitor your entire portfolio 24/7. Get instant alerts when
                  risks change. One dashboard replaces 8 different tools.
                </p>
                <div className="flex items-center justify-center gap-4">
                  <button className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 rounded-lg font-medium transition shadow-lg shadow-emerald-900/50">
                    Start Monitoring Free
                  </button>
                  <button className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg font-medium transition">
                    Watch Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

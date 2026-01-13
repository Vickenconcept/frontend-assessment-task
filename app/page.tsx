import Link from "next/link"
import { Package } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden px-16">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-teal-900/20" />
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-teal-500/10 via-transparent to-transparent" />
      
      <div className="relative z-10 container mx-auto px-4 py-16">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-teal-500 rounded flex items-center justify-center">
              <Package className="h-5 w-5 text-black" />
            </div>
            <span className="text-xl font-medium">SafeDep</span>
          </div>
        </div>

        <div className="max-w-4xl">
          <h1 className="text-6xl md:text-7xl font-medium mb-6 leading-tight">
            Internship
            <br />
            Task
          </h1>
          
          <p className="text-xl text-gray-400 mb-12 max-w-2xl">
            Explore open source package insights, vulnerabilities, dependencies, and security analysis
          </p>

          <div className="space-y-4">
            <p className="text-sm text-gray-500 uppercase tracking-wide">Try Example Packages</p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/p/npm/next/15.5.4"
                className="px-6 py-3 bg-teal-500/20 hover:bg-teal-500/30 border border-teal-500/30 rounded-lg transition-colors text-teal-400 font-mono text-sm"
              >
                /p/npm/next/15.5.4
              </Link>
              <Link
                href="/p/npm/lodash/4.17.21"
                className="px-6 py-3 bg-teal-500/20 hover:bg-teal-500/30 border border-teal-500/30 rounded-lg transition-colors text-teal-400 font-mono text-sm"
              >
                /p/npm/lodash/4.17.21
              </Link>
              <Link
                href="/p/pypi/requests/2.31.0"
                className="px-6 py-3 bg-teal-500/20 hover:bg-teal-500/30 border border-teal-500/30 rounded-lg transition-colors text-teal-400 font-mono text-sm"
              >
                /p/pypi/requests/2.31.0
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

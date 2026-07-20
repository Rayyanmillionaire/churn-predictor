import Link from "next/link"
import { Users, Upload, Settings, LayoutDashboard, ArrowLeft, Info } from "lucide-react"

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col min-h-screen w-full bg-gray-50/50">
      <div className="bg-indigo-600 text-indigo-50 px-4 py-2 text-sm text-center flex items-center justify-center gap-2 font-medium">
        <Info className="w-4 h-4" /> This is an interactive demo populated with sample data. Changes will not be saved.
      </div>
      <div className="flex flex-1">
        <aside className="hidden w-64 flex-col border-r bg-white sm:flex">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="text-indigo-600 font-bold text-lg">RetainAI <span className="bg-indigo-100 text-indigo-700 text-[10px] px-2 py-0.5 rounded-full ml-1">DEMO</span></span>
            </Link>
          </div>
          <div className="flex-1 overflow-auto py-2 pointer-events-none opacity-80">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              <div className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500">
                <LayoutDashboard className="h-4 w-4" />
                Overview
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-gray-100 px-3 py-2 text-gray-900">
                <Users className="h-4 w-4" />
                Customers
              </div>
              <div className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500">
                <Upload className="h-4 w-4" />
                Upload Data
              </div>
              <div className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500">
                <Settings className="h-4 w-4" />
                Settings
              </div>
            </nav>
          </div>
          <div className="mt-auto p-4 space-y-2">
            <Link href="/signup" className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 text-white px-3 py-2 text-sm font-medium hover:bg-indigo-700 transition-colors w-full">
              Create an Account
            </Link>
            <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-gray-900 w-full">
              <ArrowLeft className="h-4 w-4" />
              Exit Demo
            </Link>
          </div>
        </aside>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

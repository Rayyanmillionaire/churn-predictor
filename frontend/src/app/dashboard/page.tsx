import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, AlertTriangle, TrendingUp, Activity } from "lucide-react"

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8 p-2">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Overview</h1>
        <p className="text-slate-500">Welcome back! Here is what's happening with your customers today.</p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold text-slate-600">Total Customers</CardTitle>
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
              <Users className="h-4 w-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 mt-2">142</div>
            <p className="text-xs text-emerald-600 font-medium mt-1">+4% from last month</p>
          </CardContent>
        </Card>
        
        <Card className="border-red-100 shadow-sm shadow-red-50 hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-sm font-semibold text-red-600">High Risk of Churn</CardTitle>
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-3xl font-bold text-red-600 mt-2">12</div>
            <p className="text-xs text-red-500/80 font-medium mt-1">Requires immediate contact</p>
          </CardContent>
        </Card>
        
        <Card className="border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold text-slate-600">Revenue at Risk</CardTitle>
            <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center">
              <TrendingUp className="h-4 w-4 text-emerald-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 mt-2">₹12,000</div>
            <p className="text-xs text-slate-500 font-medium mt-1">Based on monthly plan values</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid gap-6 md:gap-8 mt-4">
        <Card className="border-slate-100 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-100 pb-4">
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-indigo-500" />
              Recent Activity
            </CardTitle>
            <CardDescription>
              A quick glance at your latest predictions and retention actions.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="text-sm text-slate-500 text-center py-16 flex flex-col items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-2">
                <Users className="h-6 w-6 text-slate-300" />
              </div>
              <p>No recent activity. Upload a CSV to get started!</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

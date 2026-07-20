import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { MessageSquare, PhoneCall, UserRound, Users, AlertTriangle, TrendingUp } from "lucide-react"

// Mock data for UI development
const mockCustomers = [
  {
    id: "1",
    name: "Rahul Sharma",
    phone: "+91 98765 43210",
    lastVisit: "45 days ago",
    riskScore: 85,
    riskLevel: "High"
  },
  {
    id: "2",
    name: "Anjali Desai",
    phone: "+91 99887 76655",
    lastVisit: "28 days ago",
    riskScore: 65,
    riskLevel: "Medium"
  },
  {
    id: "3",
    name: "Priya Patel",
    phone: "+91 91234 56789",
    lastVisit: "12 days ago",
    riskScore: 40,
    riskLevel: "Low"
  },
  {
    id: "4",
    name: "Vikram Singh",
    phone: "+91 88888 99999",
    lastVisit: "3 days ago",
    riskScore: 12,
    riskLevel: "Low"
  },
  {
    id: "5",
    name: "Neha Gupta",
    phone: "+91 77777 66666",
    lastVisit: "60 days ago",
    riskScore: 92,
    riskLevel: "High"
  }
]

export default function DemoPage() {
  return (
    <div className="flex flex-col gap-8 p-2 pb-12">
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

      <div className="flex flex-col gap-6 w-full">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Customers</h2>
            <p className="text-slate-500">Manage and predict retention for your client base.</p>
          </div>
        </div>
        
        <Card className="border-slate-100 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-100 pb-4">
            <CardTitle className="text-lg">At-Risk Customers</CardTitle>
            <CardDescription>
              Customers sorted by their likelihood of churning. Focus on the red items first.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-50/80">
                <TableRow className="border-slate-100 hover:bg-transparent">
                  <TableHead className="pl-6 font-semibold text-slate-600">Customer</TableHead>
                  <TableHead className="font-semibold text-slate-600">Last Visit</TableHead>
                  <TableHead className="font-semibold text-slate-600">Risk Score</TableHead>
                  <TableHead className="font-semibold text-slate-600">Status</TableHead>
                  <TableHead className="text-right pr-6 font-semibold text-slate-600">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockCustomers.sort((a, b) => b.riskScore - a.riskScore).map((customer) => (
                  <TableRow key={customer.id} className="border-slate-100 hover:bg-slate-50/80 transition-colors">
                    <TableCell className="pl-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                          <UserRound className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900">{customer.name}</div>
                          <div className="text-xs text-slate-500">{customer.phone}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-600 font-medium">{customer.lastVisit}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                          <div 
                            className={`h-full ${customer.riskLevel === 'High' ? 'bg-red-500' : customer.riskLevel === 'Medium' ? 'bg-amber-400' : 'bg-emerald-500'}`}
                            style={{ width: `${customer.riskScore}%` }}
                          />
                        </div>
                        <span className="text-sm font-bold text-slate-700 w-6">{customer.riskScore}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline"
                             className={`font-semibold border ${
                               customer.riskLevel === 'High' ? 'bg-red-50 text-red-700 border-red-200' : 
                               customer.riskLevel === 'Medium' ? 'bg-amber-50 text-amber-700 border-amber-200' : 
                               'bg-emerald-50 text-emerald-700 border-emerald-200'
                             }`}>
                        {customer.riskLevel} Risk
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <div className="flex justify-end gap-2">
                        <Button size="icon" variant="outline" className="h-9 w-9 text-indigo-600 border-indigo-100 bg-indigo-50/50 hover:bg-indigo-100 hover:text-indigo-700 transition-colors shadow-none rounded-md cursor-not-allowed">
                          <MessageSquare className="h-4 w-4 opacity-50" />
                        </Button>
                        <Button size="icon" variant="outline" className="h-9 w-9 text-indigo-600 border-indigo-100 bg-indigo-50/50 hover:bg-indigo-100 hover:text-indigo-700 transition-colors shadow-none rounded-md cursor-not-allowed">
                          <PhoneCall className="h-4 w-4 opacity-50" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

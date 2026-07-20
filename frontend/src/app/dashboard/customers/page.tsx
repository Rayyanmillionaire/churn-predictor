import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { MessageSquare, PhoneCall, UserRound } from "lucide-react"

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
    name: "Vikram Singh",
    phone: "+91 91234 56789",
    lastVisit: "3 days ago",
    riskScore: 12,
    riskLevel: "Low"
  }
]

export default function CustomersPage() {
  return (
    <div className="flex flex-col gap-6 w-full p-2">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Customers</h1>
          <p className="text-slate-500">Manage and predict retention for your client base.</p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm">
          Export CSV
        </Button>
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
              {mockCustomers.map((customer) => (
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
                      <Button size="icon" variant="outline" className="h-9 w-9 text-indigo-600 border-indigo-100 bg-indigo-50/50 hover:bg-indigo-100 hover:text-indigo-700 transition-colors shadow-none rounded-md">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="outline" className="h-9 w-9 text-indigo-600 border-indigo-100 bg-indigo-50/50 hover:bg-indigo-100 hover:text-indigo-700 transition-colors shadow-none rounded-md">
                        <PhoneCall className="h-4 w-4" />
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
  )
}

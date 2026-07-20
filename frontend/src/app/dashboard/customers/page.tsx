import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { MessageSquare, PhoneCall } from "lucide-react"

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
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Customers</h1>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>At-Risk Customers</CardTitle>
          <CardDescription>
            Customers sorted by their likelihood of churning. Contact high-risk customers immediately.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Last Visit</TableHead>
                <TableHead>Risk Score</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockCustomers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="font-medium">
                    <div>{customer.name}</div>
                    <div className="text-xs text-gray-500">{customer.phone}</div>
                  </TableCell>
                  <TableCell>{customer.lastVisit}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${customer.riskLevel === 'High' ? 'bg-red-500' : customer.riskLevel === 'Medium' ? 'bg-amber-500' : 'bg-green-500'}`}
                          style={{ width: `${customer.riskScore}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{customer.riskScore}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={customer.riskLevel === 'High' ? 'destructive' : customer.riskLevel === 'Medium' ? 'secondary' : 'default'}
                           className={customer.riskLevel === 'Medium' ? 'bg-amber-500 hover:bg-amber-600 text-white' : customer.riskLevel === 'Low' ? 'bg-green-500 hover:bg-green-600' : ''}>
                      {customer.riskLevel}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="icon" variant="outline" className="h-8 w-8 text-indigo-600 border-indigo-200 hover:bg-indigo-50">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="outline" className="h-8 w-8 text-indigo-600 border-indigo-200 hover:bg-indigo-50">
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

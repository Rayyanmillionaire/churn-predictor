"use client"

import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { MessageSquare, PhoneCall, History, User } from "lucide-react"

export default function CustomerDetailPage() {
  const params = useParams()
  const customerId = params.id

  // Mock data
  const customer = {
    name: "Rahul Sharma",
    phone: "+91 98765 43210",
    joinDate: "2023-01-15",
    planType: "Annual Membership",
    lastVisit: "2023-11-01 (45 days ago)",
    lastPayment: "2023-01-15 (11 months ago)",
    riskScore: 85,
    riskLevel: "High"
  }

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Customer Profile</h1>
        <Badge variant="destructive" className="px-3 py-1 text-sm">
          Risk Score: {customer.riskScore} ({customer.riskLevel})
        </Badge>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-gray-500" />
              Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm font-medium text-gray-500">Name</div>
                <div className="font-medium">{customer.name}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">Phone</div>
                <div className="font-medium">{customer.phone}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">Join Date</div>
                <div className="font-medium">{customer.joinDate}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">Plan Type</div>
                <div className="font-medium">{customer.planType}</div>
              </div>
            </div>
            
            <div className="pt-4 border-t grid grid-cols-2 gap-4">
               <div>
                <div className="text-sm font-medium text-gray-500">Last Visit</div>
                <div className="font-medium text-red-600">{customer.lastVisit}</div>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">Last Payment</div>
                <div className="font-medium">{customer.lastPayment}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Log Contact</CardTitle>
            <CardDescription>Record an outreach attempt to retain this customer.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Outcome</Label>
              <Select defaultValue="no_response">
                <SelectTrigger>
                  <SelectValue placeholder="Select outcome" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="renewed">Renewed / Returning</SelectItem>
                  <SelectItem value="churned">Churned (Confirmed)</SelectItem>
                  <SelectItem value="no_response">No Response</SelectItem>
                  <SelectItem value="promised">Promised to Return</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea placeholder="e.g. Called them, they said they were busy but will come next week." />
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <div className="flex gap-2">
              <Button size="icon" variant="outline" className="text-green-600 border-green-200 hover:bg-green-50">
                <MessageSquare className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="outline" className="text-indigo-600 border-indigo-200 hover:bg-indigo-50">
                <PhoneCall className="h-4 w-4" />
              </Button>
            </div>
            <Button className="bg-indigo-600 hover:bg-indigo-700">Save Log</Button>
          </CardFooter>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="h-5 w-5 text-gray-500" />
            Contact History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-gray-500 py-6 text-center">
            No previous contact history.
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

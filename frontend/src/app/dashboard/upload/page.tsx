"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Upload, FileUp, CheckCircle } from "lucide-react"

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0])
      setSuccess(false)
    }
  }

  const handleUpload = async () => {
    if (!file) return
    setUploading(true)
    
    // Simulate upload delay for MVP
    setTimeout(() => {
      setUploading(false)
      setSuccess(true)
      setFile(null)
    }, 1500)
  }

  return (
    <div className="flex flex-col gap-6 max-w-2xl mx-auto mt-8 w-full">
      <div className="flex items-center">
        <h1 className="text-2xl font-bold tracking-tight">Upload Customer Data</h1>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Import CSV</CardTitle>
          <CardDescription>
            Upload your customer visit and payment history. Ensure your CSV has the required columns: name, phone, join_date, last_visit_date, last_payment_date.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Input id="csv" type="file" accept=".csv" onChange={handleFileChange} />
          </div>
          
          {success && (
            <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-md">
              <CheckCircle className="h-5 w-5" />
              <span>Successfully uploaded and scored customers!</span>
            </div>
          )}
          
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" className="gap-2">
            <FileUp className="h-4 w-4" />
            Download Template
          </Button>
          <Button onClick={handleUpload} disabled={!file || uploading} className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2">
            <Upload className="h-4 w-4" />
            {uploading ? "Uploading..." : "Upload & Score"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}

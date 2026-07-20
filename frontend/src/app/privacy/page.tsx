import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="container max-w-3xl mx-auto px-6 py-12">
        <Link href="/">
          <Button variant="ghost" className="mb-8 -ml-4 text-slate-500 hover:text-slate-900">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>
        
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-8">Privacy Policy</h1>
        
        <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
          <p>
            <em>Last updated: July 20, 2026</em>
          </p>
          
          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">1. Information We Collect</h2>
          <p>
            When you use RetainAI, we collect two types of information:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Account Information:</strong> Your name, email address, and authentication details required to manage your account.</li>
            <li><strong>Customer Data (PII):</strong> As part of the service, you may upload your customers' Personally Identifiable Information (PII), such as names, phone numbers, visit history, and payment history.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">2. How We Use Information</h2>
          <p>
            We use the information we collect in the following ways:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Your Account Information is used to authenticate you and communicate important updates regarding the service.</li>
            <li>Your Customer Data is used <strong>solely</strong> to generate predictive churn scores and populate your dashboard. It is processed by our algorithms to identify retention risks.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">3. Information Sharing</h2>
          <p>
            <strong>We do not sell or share your Customer Data with third parties.</strong> Your data is isolated to your account and is never used to train generalized models or provided to other businesses.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">4. Data Deletion and Requests</h2>
          <p>
            You have the right to request the deletion of your account and all associated customer data. If you receive a data request from one of your customers, you can delete their record directly from your dashboard or contact us for assistance.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">5. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or need to make a data request, please contact us at <strong>privacy@retainai.example.com</strong>.
          </p>
        </div>
      </div>
    </div>
  )
}

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="container max-w-3xl mx-auto px-6 py-12">
        <Link href="/">
          <Button variant="ghost" className="mb-8 -ml-4 text-slate-500 hover:text-slate-900">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>
        
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-8">Terms of Service</h1>
        
        <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
          <p>
            <em>Last updated: July 20, 2026</em>
          </p>
          
          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">1. Acceptance of Terms</h2>
          <p>
            By accessing and using RetainAI ("the Service"), you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the Service.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">2. Description of Service</h2>
          <p>
            RetainAI provides customer retention prediction tools for businesses. The Service allows users to upload customer data (such as visit history and payment records) to generate predictive churn scores.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">3. Data Privacy and Security</h2>
          <p>
            We take your data security seriously. When you upload customer data to RetainAI:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>You maintain ownership of all your customer data.</li>
            <li>We use this data solely for the purpose of generating churn predictions for your account.</li>
            <li>We do not sell, rent, or share your customer data with third parties.</li>
            <li>You represent that you have the right and consent to upload such data to our systems.</li>
          </ul>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">4. Account Responsibilities</h2>
          <p>
            You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
          </p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">5. Contact</h2>
          <p>
            If you have any questions about these Terms, please contact us at <strong>legal@retainai.example.com</strong>.
          </p>
        </div>
      </div>
    </div>
  )
}

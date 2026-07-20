import { createClient } from './supabase/client'

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

async function getAuthHeaders(): Promise<Record<string, string>> {
  const supabase = createClient()
  const { data: { session } } = await supabase.auth.getSession()
  
  if (session?.access_token) {
    return {
      'Authorization': `Bearer ${session.access_token}`
    }
  }
  return {}
}

export async function fetchCustomers() {
  const headers = await getAuthHeaders()
  const res = await fetch(`${API_BASE_URL}/customers`, { headers })
  if (!res.ok) throw new Error("Failed to fetch customers")
  return res.json()
}

export async function uploadCustomersCSV(file: File) {
  const headers = await getAuthHeaders()
  const formData = new FormData()
  formData.append("file", file)
  
  const res = await fetch(`${API_BASE_URL}/customers/upload`, {
    method: "POST",
    headers, // Fetch will automatically append multipart/form-data boundary, just add Auth
    body: formData,
  })
  
  if (!res.ok) throw new Error("Failed to upload CSV")
  return res.json()
}

export async function triggerPrediction() {
  const headers = await getAuthHeaders()
  const res = await fetch(`${API_BASE_URL}/predict`, {
    method: "POST",
    headers,
  })
  
  if (!res.ok) throw new Error("Failed to trigger predictions")
  return res.json()
}

export async function getPredictions() {
  const headers = await getAuthHeaders()
  const res = await fetch(`${API_BASE_URL}/predictions`, { headers })
  if (!res.ok) throw new Error("Failed to fetch predictions")
  return res.json()
}

export async function logContact(customerId: string, note: string, outcome: string) {
  const headers = await getAuthHeaders()
  const res = await fetch(`${API_BASE_URL}/customers/${customerId}/contact?note=${encodeURIComponent(note)}&outcome=${encodeURIComponent(outcome)}`, {
    method: "POST",
    headers,
  })
  
  if (!res.ok) throw new Error("Failed to log contact")
  return res.json()
}

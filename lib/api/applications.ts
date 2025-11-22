import { CreateApplicationInput, UpdateApplicationInput } from '@/lib/validations/application'

const API_BASE = '/api/applications'

async function handleResponse(res: Response) {
  const body = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(body?.error || res.statusText || 'Request failed') as any
    err.status = res.status
    err.details = body?.details
    throw err
  }
  return body
}

export async function getApplications() {
  const res = await fetch(API_BASE, { credentials: 'include' })
  return handleResponse(res)
}

export async function createApplication(input: CreateApplicationInput) {
  const res = await fetch(API_BASE, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  return handleResponse(res)
}

export async function updateApplication(id: string, input: UpdateApplicationInput) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PATCH',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  return handleResponse(res)
}

export async function deleteApplication(id: string) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  })
  return handleResponse(res)
}

export default {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
}

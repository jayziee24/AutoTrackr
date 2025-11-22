// Application types matching the database schema
export type ApplicationStatus = 'applied' | 'interviewing' | 'offered' | 'rejected'

export interface Application {
  id: string
  user_id: string
  title: string
  company: string
  url: string | null
  date_applied: string
  status: ApplicationStatus
  notes: string | null
  created_at: string
  updated_at: string
}

export interface CreateApplicationDto {
  title: string
  company: string
  url?: string
  date_applied?: string
  status: ApplicationStatus
  notes?: string
}

export interface UpdateApplicationDto {
  title?: string
  company?: string
  url?: string
  date_applied?: string
  status?: ApplicationStatus
  notes?: string
}


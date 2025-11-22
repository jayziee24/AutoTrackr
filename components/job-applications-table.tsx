"use client"

import { useState, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Trash2, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"
import api from '@/lib/api/applications'

type ApiApplication = {
  id: string
  title: string
  company: string
  url?: string | null
  date_applied?: string | null
  status: 'applied' | 'interviewing' | 'offered' | 'rejected'
}

interface JobApplication {
  id: string
  company: string
  position: string
  status: "applied" | "interviewing" | "offered" | "rejected"
  appliedDate: string
  jobUrl?: string
}

const mockApplications: JobApplication[] = [
  {
    id: "1",
    company: "Google",
    position: "Senior Engineer",
    status: "interviewing",
    appliedDate: "2024-11-01",
    jobUrl: "https://google.com/careers",
  },
  {
    id: "2",
    company: "Meta",
    position: "Product Manager",
    status: "applied",
    appliedDate: "2024-11-02",
    jobUrl: "https://meta.com/careers",
  },
  {
    id: "3",
    company: "Microsoft",
    position: "Cloud Architect",
    status: "rejected",
    appliedDate: "2024-10-28",
  },
  {
    id: "4",
    company: "Apple",
    position: "Software Engineer",
    status: "offered",
    appliedDate: "2024-11-03",
  },
]

const statusConfig = {
  applied: { label: "Applied", color: "bg-blue-900 text-blue-100" },
  interviewing: { label: "Interviewing", color: "bg-purple-900 text-purple-100" },
  offered: { label: "Offered", color: "bg-green-900 text-green-100" },
  rejected: { label: "Rejected", color: "bg-red-900 text-red-100" },
}

export function JobApplicationsTable() {
  const [applications, setApplications] = useState<JobApplication[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredApplications, setFilteredApplications] = useState<JobApplication[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const filtered = applications.filter(
      (app) =>
        app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.position.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    setFilteredApplications(filtered)
  }, [searchTerm, applications])

  useEffect(() => {
    let mounted = true
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const body = await api.getApplications()
        // body is { applications: [...] }
        const apps: ApiApplication[] = body.applications || []
        if (!mounted) return
        const mapped: JobApplication[] = apps.map((a) => ({
          id: a.id,
          company: a.company,
          position: a.title,
          status: a.status,
          appliedDate: a.date_applied || new Date().toISOString().split('T')[0],
          jobUrl: a.url || undefined,
        }))
        setApplications(mapped)
      } catch (err: any) {
        setError(err?.message || 'Failed to load applications')
        console.error('Error loading applications:', err)
      } finally {
        setLoading(false)
      }
    }

    load()
    return () => {
      mounted = false
    }
  }, [])

  const handleDelete = async (id: string) => {
    // optimistic update
    const prev = applications
    setApplications(applications.filter((app) => app.id !== id))
    try {
      await api.deleteApplication(id)
      // Refresh data after successful delete
      const body = await api.getApplications()
      const apps: ApiApplication[] = body.applications || []
      const mapped: JobApplication[] = apps.map((a) => ({
        id: a.id,
        company: a.company,
        position: a.title,
        status: a.status,
        appliedDate: a.date_applied || new Date().toISOString().split('T')[0],
        jobUrl: a.url || undefined,
      }))
      setApplications(mapped)
    } catch (err: any) {
      // rollback
      setApplications(prev)
      console.error('Failed to delete', err)
      alert(err?.message || 'Failed to delete application')
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <div className="space-y-4">
      {loading && (
        <div className="text-sm text-muted-foreground">Loading applications...</div>
      )}
      {error && (
        <div className="text-sm text-destructive">Error: {error}</div>
      )}
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
        <Input
          placeholder="Search by company or position..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 bg-muted/50 border-border"
        />
      </div>

      {/* Table */}
      <Card className="border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-muted-foreground">Company</TableHead>
              <TableHead className="text-muted-foreground">Position</TableHead>
              <TableHead className="text-muted-foreground">Status</TableHead>
              <TableHead className="text-muted-foreground">Applied Date</TableHead>
              <TableHead className="text-muted-foreground text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredApplications.length > 0 ? (
              filteredApplications.map((app) => (
                <TableRow key={app.id} className="border-border hover:bg-muted/30">
                  <TableCell className="font-semibold">{app.company}</TableCell>
                  <TableCell>{app.position}</TableCell>
                  <TableCell>
                    <Badge className={cn("font-medium", statusConfig[app.status].color)}>
                      {statusConfig[app.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(app.appliedDate)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      {app.jobUrl && (
                        <Button variant="ghost" size="sm" asChild>
                          <a href={app.jobUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink size={16} />
                          </a>
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(app.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  {applications.length === 0 
                    ? "No applications yet. Click 'Add Application' to get started!"
                    : "No applications found. Try a different search."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total", value: applications.length, color: "text-foreground" },
          {
            label: "Applied",
            value: applications.filter((a) => a.status === "applied").length,
            color: "text-blue-400",
          },
          {
            label: "Interviewing",
            value: applications.filter((a) => a.status === "interviewing").length,
            color: "text-purple-400",
          },
          {
            label: "Offered",
            value: applications.filter((a) => a.status === "offered").length,
            color: "text-green-400",
          },
        ].map((stat) => (
          <Card key={stat.label} className="border-border p-4">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className={cn("text-2xl font-bold", stat.color)}>{stat.value}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}

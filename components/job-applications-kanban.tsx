"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trash2, ExternalLink } from "lucide-react"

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

const columns = [
  { id: "applied", title: "Applied", color: "bg-blue-900/20 border-blue-700" },
  { id: "interviewing", title: "Interviewing", color: "bg-purple-900/20 border-purple-700" },
  { id: "offered", title: "Offered", color: "bg-green-900/20 border-green-700" },
  { id: "rejected", title: "Rejected", color: "bg-red-900/20 border-red-700" },
]

const statusBadgeConfig = {
  applied: "bg-blue-900 text-blue-100",
  interviewing: "bg-purple-900 text-purple-100",
  offered: "bg-green-900 text-green-100",
  rejected: "bg-red-900 text-red-100",
}

export function JobApplicationsKanban() {
  const [applications, setApplications] = useState<JobApplication[]>(mockApplications)

  const handleDelete = (id: string) => {
    setApplications(applications.filter((app) => app.id !== id))
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {columns.map((column) => (
        <div key={column.id} className="space-y-3">
          {/* Column Header */}
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-foreground">{column.title}</h3>
            <Badge variant="secondary" className="bg-muted/50">
              {applications.filter((a) => a.status === column.id).length}
            </Badge>
          </div>

          {/* Column Container */}
          <div className={`space-y-3 p-3 rounded-lg border-2 ${column.color} min-h-96`}>
            {applications
              .filter((app) => app.status === column.id)
              .map((app) => (
                <Card
                  key={app.id}
                  className="p-4 border-border bg-card hover:bg-card/80 transition-colors cursor-pointer group"
                >
                  <div className="space-y-2">
                    <p className="font-semibold text-foreground text-sm">{app.company}</p>
                    <p className="text-xs text-muted-foreground">{app.position}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(app.appliedDate)}</p>
                  </div>
                  <div className="flex gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    {app.jobUrl && (
                      <Button variant="ghost" size="sm" asChild className="flex-1">
                        <a href={app.jobUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={14} />
                        </a>
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(app.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </Card>
              ))}
          </div>
        </div>
      ))}
    </div>
  )
}

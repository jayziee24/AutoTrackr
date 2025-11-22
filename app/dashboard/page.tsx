"use client"

import { useState } from "react"
import { JobApplicationsTable } from "@/components/job-applications-table"
import { JobApplicationsKanban } from "@/components/job-applications-kanban"
import { AddApplicationDialog } from "@/components/add-application-dialog"
import AuthGuard from '@/components/auth-guard'
import { UserProfile } from "@/components/user-profile"
import { Button } from "@/components/ui/button"
import { LayoutGrid, List } from "lucide-react"

export default function DashboardPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [viewMode, setViewMode] = useState<"table" | "kanban">("table")
  const [refreshKey, setRefreshKey] = useState(0)

  const handleAddSuccess = () => {
    setIsDialogOpen(false)
    // Trigger refresh of table/kanban components
    setRefreshKey(prev => prev + 1)
  }

  return (
    <AuthGuard>
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl p-6">
        {/* Header */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Job Tracker</h1>
            <p className="text-muted-foreground">Track and manage your job applications</p>
          </div>
          <UserProfile />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mb-6 gap-4">
          <div className="flex gap-2">
            <Button
              variant={viewMode === "table" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("table")}
              className="gap-2"
            >
              <List size={16} />
              Table
            </Button>
            <Button
              variant={viewMode === "kanban" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("kanban")}
              className="gap-2"
            >
              <LayoutGrid size={16} />
              Kanban
            </Button>
          </div>

          <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
            Add Application
          </Button>
        </div>

        {/* Content */}
        <div>
          {viewMode === "table" ? (
            <JobApplicationsTable key={refreshKey} />
          ) : (
            <JobApplicationsKanban key={refreshKey} />
          )}
        </div>

        {/* Dialog */}
        <AddApplicationDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} onSuccess={handleAddSuccess} />
        </div>
      </main>
    </AuthGuard>
  )
}

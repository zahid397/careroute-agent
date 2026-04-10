import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export interface CommunityReport {
  id: string; type: string; area: string; description: string;
  severity: string; votes: number; created_at: string;
}

export const useCommunityReports = () => {
  const [reports, setReports] = useState<CommunityReport[]>([])
  const [loading, setLoading] = useState(true)

  const loadReports = async () => {
    try {
      const { data, error } = await supabase
        .from('community_reports')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20)
      if (error) throw error
      if (data) setReports(data as CommunityReport[])
    } catch (err) {
      console.warn('Failed to load reports (demo mode):', err)
    }
    setLoading(false)
  }

  useEffect(() => {
    loadReports()
    let channel: any
    try {
      channel = supabase
        .channel('community_reports')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'community_reports' }, () => {
          loadReports()
        })
        .subscribe()
    } catch (e) {
      console.warn('Realtime subscription failed:', e)
    }
    return () => { if (channel) supabase.removeChannel(channel) }
  }, [])

  const addReport = async (report: Omit<CommunityReport, 'id' | 'votes' | 'created_at'>) => {
    try {
      const { error } = await supabase.from('community_reports').insert(report)
      if (error) throw error
    } catch (err) {
      console.warn('Failed to add report:', err)
    }
  }

  const vote = async (id: string) => {
    try {
      const report = reports.find(r => r.id === id)
      if (report) {
        const { error } = await supabase.from('community_reports').update({ votes: report.votes + 1 }).eq('id', id)
        if (error) throw error
      }
    } catch (err) {
      console.warn('Failed to vote:', err)
    }
  }

  return { reports, loading, addReport, vote }
}

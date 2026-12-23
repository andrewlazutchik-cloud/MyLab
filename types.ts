export type ModuleId = 'overview' | 'command' | 'knowledge' | 'finance' | 'laboratory' | 'intelligence' | 'control' | 'universe'

export type Project = {
  id: string
  name: string
  description: string
  status: 'active' | 'planning' | 'paused'
  progress: number
  updated: string
  accent: string
}

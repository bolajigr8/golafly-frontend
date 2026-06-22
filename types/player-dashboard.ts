export type Position =
  | 'RW'
  | 'LW'
  | 'ST'
  | 'CAM'
  | 'CM'
  | 'CB'
  | 'LB'
  | 'RB'
  | 'GK'

export type NotificationCategory =
  | 'all'
  | 'unread'
  | 'reports'
  | 'camp'
  | 'messages'
  | 'opportunities'
  | 'system'

export type VideoCategory =
  | 'all'
  | 'match-highlights'
  | 'skills'
  | 'training'
  | 'other'

export type MessageStatus = 'online' | 'offline' | 'away'

export interface PlayerProfile {
  id: string
  firstName: string
  lastName: string
  initials: string
  position: Position[]
  nationality: string
  nationalityFlag: string
  age: number
  height: string
  weight: string
  preferredFoot: 'Right' | 'Left' | 'Both'
  currentClub: string
  academy: string
  joined: string
  profileCompletion: number
  bio: string
  tags: string[]
  avatarUrl?: string
  playerId: string
  language: string
  dob: string
  city: string
  email: string
  phone: string
  playingStyle: string
  strengths: string[]
  weaknesses: string[]
  workRate: string
  currentLevel: string
  availability: string
}

export interface PlayerStats {
  pace: number
  dribbling: number
  passing: number
  finishing: number
  physical: number
  tactical: number
  mentality: number
}

export interface CareerSummary {
  matches: number
  goals: number
  assists: number
  motm: number
  minutesPlayed: number
  yellowCards: number
  redCards: number
}

export interface Video {
  id: string
  title: string
  category: string
  uploadedDate: string
  description: string
  tags: string[]
  duration: string
  views: number
  likes: number
  scoutViews: number
  thumbnailUrl: string
}

export interface VideoStats {
  totalUploaded: number
  totalViews: number
  totalLikes: number
  scoutViews: number
  profileImpact: number
}

export interface CampDay {
  day: number
  date: string
  schedule: { time: string; activity: string }[]
}

export interface Camp {
  id: string
  name: string
  fullName: string
  location: string
  startDate: string
  endDate: string
  dateRange: string
  registrationStatus: 'Confirmed' | 'Pending' | 'Cancelled'
  paymentStatus: 'Paid in Full' | 'Pending' | 'Partial'
  venue: string
  venueAddress: string
  checkIn: string
  checkOut: string
  whatToBring: string[]
  schedule: CampDay[]
  documents: CampDocument[]
  isPast?: boolean
}

export interface CampDocument {
  id: string
  name: string
  type: string
  size: string
}

export interface Message {
  id: string
  text: string
  time: string
  isSent: boolean
}

export interface Conversation {
  id: string
  name: string
  initials: string
  role: string
  organization: string
  status: MessageStatus
  lastMessage: string
  timeAgo: string
  unreadCount?: number
  messages: Message[]
}

export interface Notification {
  id: string
  category: Omit<NotificationCategory, 'all' | 'unread'>
  title: string
  description: string
  time: string
  isRead: boolean
  actionLabel?: string
  actionHref?: string
}

export interface ScoutReport {
  overallScore: number
  overallPotential: number
  potentialLabel: string
  recommendation: string
  camp: string
  scoutName: string
  scoutInitials: string
  scoutRole: string
  scoutedOn: string
  summary: string
  attributes: {
    pace: number
    dribbling: number
    passing: number
    finishing: number
    tactical: number
    physical: number
    mentality: number
  }
  redAreas: ScoutEvalArea
  amberAreas: ScoutEvalArea
  greenAreas: ScoutEvalArea
  playerComparison: {
    topPercent: number
    totalPlayers: number
    pace: string
    dribbling: string
    finishing: string
    overall: string
  }
  developmentPlan: DevelopmentItem[]
}

export interface ScoutEvalArea {
  label: string
  count: number
  description: string
  items: { name: string; score: string }[]
  focus: string[]
}

export interface DevelopmentItem {
  id: string
  title: string
  focus: string
  priority: 'High' | 'Medium' | 'Low'
  type: 'weakness' | 'improvement' | 'strength'
}

export interface Achievement {
  id: string
  title: string
  subtitle: string
}

export interface SettingsSubNav {
  id: string
  label: string
  icon: string
}

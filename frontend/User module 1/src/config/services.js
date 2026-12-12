// Everything that differs between domains lives here. Add a domain by adding one entry.
import { GraduationCap, MonitorCog, FileText, Wallet, CalendarCheck, ScrollText, Laptop, Wifi, AppWindow, KeyRound } from 'lucide-react'

export const SERVICES = {
  university: {
    name: 'University Services',
    short: 'University',
    icon: GraduationCap,
    gradient: 'from-violet-600 via-fuchsia-500 to-orange-300',
    pitch: 'Admissions, examinations, fees and transcripts.',
    welcome: 'Ask me about admissions, exams, fees or transcripts.',
    idLabel: 'Roll number',
    idPlaceholder: 'BSCS-22-001',
    departments: ['Computer Science', 'Software Engineering', 'Information Technology', 'Artificial Intelligence', 'Business Administration', 'English', 'Mathematics'],
    hasSemester: true,
    topics: [['Admissions', FileText], ['Examinations', CalendarCheck], ['Fees', Wallet], ['Transcripts', ScrollText]],
    questions: ['When is the fee deadline?', 'How do I get a transcript?', 'When are the final exams?'],
    ticketWord: 'Requests',
    modules: { assistant: 'Academic Assistant', discover: 'University Services', tickets: 'My Requests' },
    stats: ['Questions asked', 'Resolved', 'Open requests', 'Saved chats'],
  },
  it: {
    name: 'IT Support',
    short: 'IT Support',
    icon: MonitorCog,
    gradient: 'from-indigo-600 via-violet-500 to-teal-300',
    pitch: 'Software, hardware, network and technical tickets.',
    welcome: 'Tell me what is broken: software, hardware, network or your password.',
    idLabel: 'Employee / user ID',
    idPlaceholder: 'EMP-1024',
    departments: ['Administration', 'Engineering', 'Finance', 'Human Resources', 'Operations', 'Sales'],
    hasSemester: false,
    topics: [['Software', AppWindow], ['Hardware', Laptop], ['Network', Wifi], ['Passwords', KeyRound]],
    questions: ['My Wi-Fi keeps dropping', 'How do I reset my password?', 'My laptop will not start'],
    ticketWord: 'Incidents',
    modules: { assistant: 'Tech Assistant', discover: 'IT Services', tickets: 'My Incidents' },
    stats: ['Issues asked', 'Fixed', 'Open incidents', 'Saved chats'],
  },
}

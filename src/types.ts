export type Role = 'Student' | 'Faculty' | 'Administrator' | 'Alumni';
export type View = 'Overview' | 'Notes' | 'Accessibility' | 'Permissions' | 'AI Assistant' | 'Alumni Help Desk' | 'Complaints';
export type Status = 'Pending' | 'Approved' | 'Rejected' | 'Submitted' | 'Under Review' | 'In Progress' | 'Resolved' | 'Open' | 'Answered';

export interface Note { id: string; title: string; subject: string; department: string; semester: string; author: string; uploaded: string; pages: number; size: string; color: string; }
export interface AccessibilityRequest { id: string; type: string; location: string; details: string; priority: string; status: Status; submitted: string; }
export interface Permission { id: string; type: string; purpose: string; from: string; to: string; status: Status; submitted: string; requestedBy: string; }
export interface Complaint { id: string; reference: string; category: string; subject: string; details: string; priority: string; status: Status; submitted: string; submittedBy: string; }
export interface AlumniProfile { id: string; name: string; initials: string; department: string; graduation: string; role: string; company: string; expertise: string[]; availability: string; color: string; }
export interface AlumniQuestion { id: string; alumniId: string; subject: string; question: string; status: Status; answer?: string; askedOn: string; }
export interface ChatMessage { id: string; from: 'user' | 'assistant'; text: string; time: string; }

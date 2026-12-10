import type { AlumniProfile, AlumniQuestion, Complaint, Note, Permission, AccessibilityRequest, ChatMessage } from './types';

export const notesSeed: Note[] = [
  { id: 'n1', title: 'Data Structures & Algorithms', subject: 'Computer Science', department: 'School of Computing', semester: 'Semester 4', author: 'Dr. R. Menon', uploaded: 'Dec 08, 2026', pages: 42, size: '2.4 MB', color: 'blue' },
  { id: 'n2', title: 'Microeconomics — Unit 3', subject: 'Economics', department: 'School of Business', semester: 'Semester 2', author: 'Prof. A. Sharma', uploaded: 'Dec 06, 2026', pages: 28, size: '1.8 MB', color: 'amber' },
  { id: 'n3', title: 'Human Computer Interaction', subject: 'Design', department: 'School of Design', semester: 'Semester 5', author: 'Dr. Neha Rao', uploaded: 'Dec 04, 2026', pages: 35, size: '3.1 MB', color: 'violet' },
  { id: 'n4', title: 'Financial Accounting — Revision', subject: 'Commerce', department: 'School of Business', semester: 'Semester 1', author: 'Prof. Vivek Jain', uploaded: 'Dec 02, 2026', pages: 19, size: '980 KB', color: 'emerald' },
];
export const accessibilitySeed: AccessibilityRequest[] = [{ id: 'a1', type: 'Classroom accessibility', location: 'Block C · Room 204', details: 'Need a front-row seat and ramp access for the midterm.', priority: 'High', status: 'In Progress', submitted: 'Dec 08, 2026' }];
export const permissionsSeed: Permission[] = [
  { id: 'p1', type: 'Academic permission', purpose: 'Attend the National Design Hackathon', from: 'Dec 18, 2026', to: 'Dec 20, 2026', status: 'Pending', submitted: 'Dec 09, 2026', requestedBy: 'Ananya Iyer' },
  { id: 'p2', type: 'Leave request', purpose: 'Family function in hometown', from: 'Nov 28, 2026', to: 'Nov 29, 2026', status: 'Approved', submitted: 'Nov 24, 2026', requestedBy: 'Ananya Iyer' },
];
export const complaintsSeed: Complaint[] = [{ id: 'c1', reference: 'SW-261208-K7P2', category: 'Infrastructure', subject: 'Water dispenser on Block B floor 2', details: 'The dispenser has been unavailable for three days.', priority: 'Medium', status: 'In Progress', submitted: 'Dec 08, 2026', submittedBy: 'Ananya Iyer' }];
export const alumniSeed: AlumniProfile[] = [
  { id: 'al1', name: 'Karan Malhotra', initials: 'KM', department: 'Computer Science', graduation: '2022', role: 'Product Engineer', company: 'Razorpay', expertise: ['Placements', 'Backend', 'Interviews'], availability: 'Available today', color: 'blue' },
  { id: 'al2', name: 'Sana Qureshi', initials: 'SQ', department: 'Business Administration', graduation: '2021', role: 'Strategy Consultant', company: 'Deloitte', expertise: ['Internships', 'Case prep', 'Careers'], availability: 'Replies within 24h', color: 'violet' },
  { id: 'al3', name: 'Arjun Reddy', initials: 'AR', department: 'Mechanical Engineering', graduation: '2020', role: 'Founder & Mentor', company: 'BuildLab', expertise: ['Startups', 'Portfolio', 'Networking'], availability: 'Available tomorrow', color: 'emerald' },
];
export const alumniQuestionsSeed: AlumniQuestion[] = [{ id: 'q1', alumniId: 'al1', subject: 'Preparing for product companies', question: 'What projects helped you stand out during placements?', answer: 'Focus on one project with a clear user outcome, measurable impact, and a thoughtful README. Depth beats a long list.', status: 'Answered', askedOn: 'Dec 09, 2026' }];
export const chatSeed: ChatMessage[] = [{ id: 'm1', from: 'assistant', text: 'Hi Ananya. I can help you find notes, submit a request, track a complaint, or connect with alumni.', time: '09:41 AM' }];

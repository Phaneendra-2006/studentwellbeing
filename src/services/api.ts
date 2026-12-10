import type { AccessibilityRequest, AlumniQuestion, Complaint, Note, Permission, Status } from '../types';

const delay = (value: unknown) => new Promise(resolve => setTimeout(() => resolve(value), 180));
export const studentWellApi = {
  createCase: async (payload: Record<string, unknown>) => delay({ caseNumber: `SW-${Date.now().toString().slice(-8)}`, ...payload }),
  createAccessibilityRequest: async (payload: AccessibilityRequest) => delay(payload),
  createPermissionRequest: async (payload: Permission) => delay(payload),
  createComplaint: async (payload: Complaint) => delay(payload),
  updateComplaint: async (id: string, status: Status) => delay({ id, status }),
  uploadFacultyNote: async (payload: Note) => delay(payload),
  createAlumniQuestion: async (payload: AlumniQuestion) => delay(payload),
  respondToAlumniQuestion: async (id: string, answer: string) => delay({ id, answer, status: 'Answered' as Status }),
  routeToDepartment: async (department: string) => delay({ department, routed: true }),
};

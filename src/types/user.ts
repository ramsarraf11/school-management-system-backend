// src/types/user.d.ts
export type DecodedUser = {
  id: number;
  email: string;
  organizationId: number;
  roleId: number;
  studentId?: string | null;
  teacherId?: number | null;
};

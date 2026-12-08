import bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import { Op, Transaction } from 'sequelize';
import User from '../models/user.model';
import Role from '../models/role.model';
import Student from '../models/student.model';

export interface IssuedCredentials {
  username: string;
  password: string;
}

const generatePassword = (): string => randomBytes(9).toString('base64url');

const roleIdByName = async (name: string): Promise<number> => {
  const role = await Role.findOne({ where: { RoleName: name } });
  if (!role) throw new Error(`Role "${name}" is not configured`);
  return role.Id;
};

const uniqueUsername = async (base: string, organizationId: number): Promise<string> => {
  const clean = base.trim().toLowerCase().replace(/\s+/g, '');
  let candidate = clean;
  if (await User.findOne({ where: { Username: candidate } })) candidate = `${clean}.${organizationId}`;
  for (let n = 2; await User.findOne({ where: { Username: candidate } }); n++) candidate = `${clean}.${organizationId}.${n}`;
  return candidate;
};

const freeEmail = async (preferred: string | undefined, fallback: string): Promise<string> => {
  const email = preferred?.trim().toLowerCase();
  if (email && !(await User.findOne({ where: { Email: email } }))) return email;
  return fallback.toLowerCase();
};

interface Target {
  kind: 'Student' | 'Teacher';
  linkField: 'StudentId' | 'TeacherId';
  linkValue: string | number;
  name: string;
  email?: string;
  usernameBase: string;
  organizationId: number;
}

/**
 * Creates the login for a student/teacher, or resets its password when one already exists.
 * The plain-text password is returned once and is never stored.
 */
const issue = async (target: Target, transaction?: Transaction, password?: string): Promise<IssuedCredentials> => {
  const plain = password || generatePassword();
  const hash = await bcrypt.hash(plain, 10);
  const existing = await User.findOne({ where: { [target.linkField]: target.linkValue }, transaction });
  if (existing) {
    await existing.update({ Password: hash, IsActive: true }, { transaction });
    return { username: existing.Username, password: plain };
  }

  const roleId = await roleIdByName(target.kind);
  const username = await uniqueUsername(target.usernameBase, target.organizationId);
  const email = await freeEmail(target.email, `${username}@${target.kind.toLowerCase()}.local`);
  await User.create(
    {
      Name: target.name,
      Email: email,
      Username: username,
      Password: hash,
      RoleId: roleId,
      OrganizationId: target.organizationId,
      [target.linkField]: target.linkValue,
    },
    { transaction },
  );
  return { username, password: plain };
};

export const issueStudentLogin = async (
  student: { Id: string; FirstName: string; LastName?: string; Email?: string; AdmissionNumber: string; OrganizationId: number },
  options: { username?: string; password?: string; transaction?: Transaction } = {},
) => {
  const credentials = await issue(
    {
      kind: 'Student',
      linkField: 'StudentId',
      linkValue: student.Id,
      name: `${student.FirstName} ${student.LastName ?? ''}`.trim(),
      email: student.Email,
      usernameBase: options.username || student.AdmissionNumber,
      organizationId: student.OrganizationId,
    },
    options.transaction,
    options.password,
  );
  await Student.update({ LoginUsername: credentials.username }, { where: { Id: student.Id }, transaction: options.transaction });
  return credentials;
};

export const issueTeacherLogin = (
  teacher: { Id: number; Name: string; Email: string; OrganizationId: number },
  options: { password?: string; transaction?: Transaction } = {},
) =>
  issue(
    {
      kind: 'Teacher',
      linkField: 'TeacherId',
      linkValue: teacher.Id,
      name: teacher.Name,
      email: teacher.Email,
      usernameBase: teacher.Email,
      organizationId: teacher.OrganizationId,
    },
    options.transaction,
    options.password,
  );

export const removeLinkedLogin = async (field: 'StudentId' | 'TeacherId', value: string | number, transaction?: Transaction) => {
  await User.destroy({ where: { [field]: value, RoleId: { [Op.ne]: 0 } }, transaction });
};

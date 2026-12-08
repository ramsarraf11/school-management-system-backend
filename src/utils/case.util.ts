/**
 * Maps top-level camelCase keys of an incoming payload to the PascalCase
 * property names used by the Sequelize models. Keys that are already
 * PascalCase are kept as-is. Aliases/ignored keys allow renamed/removed fields.
 */
export const toPascalKeys = (
  data: any,
  options: { aliases?: Record<string, string>; ignore?: string[] } = {}
): any => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return data;
  const { aliases = {}, ignore = [] } = options;
  const result: Record<string, any> = {};
  for (const [key, value] of Object.entries(data)) {
    if (ignore.includes(key)) continue;
    const mapped = aliases[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
    result[mapped] = value;
  }
  return result;
};

export const STUDENT_KEY_OPTIONS = {
  aliases: {
    guardianName: 'ParentName',
    guardianPhone: 'ParentPhone',
    guardianEmail: 'ParentEmail',
    guardianOccupation: 'ParentOccupation',
    guardianEducation: 'ParentEducation',
    class: 'Class',
  } as Record<string, string>,
  ignore: ['ecNumber', 'udiseNumber', 'panNumber', 'userId', 'loginPassword'],
};

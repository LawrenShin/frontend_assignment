import type { ApiUser, DepartmentSummaries } from './types';

/**
 * Groups users in a single pass. Each department is aggregated as users are
 * visited, avoiding intermediate arrays and repeated filter/map operations.
 */
export function transformUsers(users: readonly ApiUser[]): DepartmentSummaries {
  const summaries: DepartmentSummaries = {};
  const ageBounds: Record<string, { min: number; max: number }> = {};

  for (const user of users) {
    const department = user.company.department || 'Unassigned';
    let summary = summaries[department];

    if (!summary) {
      summary = summaries[department] = {
        male: 0,
        female: 0,
        ageRange: '',
        hair: {},
        addressUser: {},
      };
      ageBounds[department] = { min: user.age, max: user.age };
    }

    const gender = user.gender.toLowerCase();
    if (gender === 'male') summary.male += 1;
    if (gender === 'female') summary.female += 1;

    const bounds = ageBounds[department];
    bounds.min = Math.min(bounds.min, user.age);
    bounds.max = Math.max(bounds.max, user.age);

    const hairColor = user.hair.color || 'Unknown';
    summary.hair[hairColor] = (summary.hair[hairColor] ?? 0) + 1;
    summary.addressUser[`${user.firstName}${user.lastName}`] = user.address.postalCode;
  }

  for (const [department, summary] of Object.entries(summaries)) {
    const { min, max } = ageBounds[department];
    summary.ageRange = `${min}-${max}`;
  }

  return summaries;
}

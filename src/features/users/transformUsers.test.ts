import { describe, expect, it } from 'vitest';
import { transformUsers } from './transformUsers';
import type { ApiUser } from './types';

const makeUser = (overrides: Partial<ApiUser> = {}): ApiUser => ({
  firstName: 'Alex',
  lastName: 'Morgan',
  age: 30,
  gender: 'male',
  hair: { color: 'Brown' },
  address: { postalCode: '10001' },
  company: { department: 'Engineering' },
  ...overrides,
});

describe('transformUsers', () => {
  it('groups users and calculates gender, age, hair and address summaries', () => {
    const users = [
      makeUser(),
      makeUser({ firstName: 'Sam', lastName: 'Lee', age: 24, gender: 'female', hair: { color: 'Black' }, address: { postalCode: '90210' } }),
      makeUser({ firstName: 'Taylor', lastName: 'Reed', age: 41, gender: 'female', company: { department: 'Design' } }),
    ];

    expect(transformUsers(users)).toEqual({
      Engineering: {
        male: 1,
        female: 1,
        ageRange: '24-30',
        hair: { Brown: 1, Black: 1 },
        addressUser: { AlexMorgan: '10001', SamLee: '90210' },
      },
      Design: {
        male: 0,
        female: 1,
        ageRange: '41-41',
        hair: { Brown: 1 },
        addressUser: { TaylorReed: '10001' },
      },
    });
  });

  it('returns an empty object for an empty response', () => {
    expect(transformUsers([])).toEqual({});
  });

  it('handles unknown departments and hair colors', () => {
    const user = makeUser({
      hair: { color: '' },
      company: { department: '' },
    });
    expect(transformUsers([user]).Unassigned.hair).toEqual({ Unknown: 1 });
  });
});

import type { UsersApiResponse } from './types';

const USERS_ENDPOINT = 'https://dummyjson.com/users?limit=0';

export async function fetchUsers(signal?: AbortSignal): Promise<UsersApiResponse> {
  const response = await fetch(USERS_ENDPOINT, { signal });
  if (!response.ok) {
    throw new Error(`Unable to load users (${response.status} ${response.statusText})`);
  }

  const payload: unknown = await response.json();
  if (!isUsersApiResponse(payload)) {
    throw new Error('The users API returned an unexpected response.');
  }
  return payload;
}

function isUsersApiResponse(value: unknown): value is UsersApiResponse {
  if (typeof value !== 'object' || value === null || !('users' in value)) return false;
  return Array.isArray(value.users);
}

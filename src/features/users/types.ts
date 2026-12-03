export interface ApiUser {
  readonly firstName: string;
  readonly lastName: string;
  readonly age: number;
  readonly gender: string;
  readonly hair: { readonly color: string };
  readonly address: { readonly postalCode: string };
  readonly company: { readonly department: string };
}

export interface UsersApiResponse {
  readonly users: ApiUser[];
  readonly total: number;
  readonly skip: number;
  readonly limit: number;
}

export interface DepartmentSummary {
  male: number;
  female: number;
  ageRange: string;
  hair: Record<string, number>;
  addressUser: Record<string, string>;
}

export type DepartmentSummaries = Record<string, DepartmentSummary>;

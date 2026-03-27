// 'export' makes this type available to other files.
// 'type Role =' defines a new TypeScript type alias.
// The strings separated by '|' create a "Union Type", meaning Role can ONLY be one of these exact strings.
export type Role = 'md' | 'director' | 'gm' | 'branch_manager' | 'abm' | 'sales_officer' | 'client' | 'branch_admin';

// 'export' makes this interface available to other files.
// 'interface User' defines the exact shape/structure of a User object, including what fields it has and their types.
export interface User {
  // 'id: string;' enforces that the 'id' field must always be text (a string).
  id: string;
  // 'name: string;' enforces that 'name' must be text.
  name: string;
  // 'email: string;' enforces that 'email' must be text.
  email: string;
  // 'role: Role;' enforces that the 'role' field must exactly match one of the string options we defined in the 'Role' type above.
  role: Role;
  // 'managerId?: string;' uses the '?' to mark this field as optional, meaning it can be a string or undefined.
  managerId?: string;
  // 'branchId?: string;' is also optional, representing the branch they belong to.
  branchId?: string;
  // 'hasSmartphone: boolean;' enforces that this field must be strictly true or false.
  hasSmartphone: boolean;
  // 'isActive: boolean;' limits this field to true or false.
  isActive: boolean;
  // 'createdAt: Date;' ensures this field must be a valid JavaScript Date object, not just a string or number.
  createdAt: Date;
}

// Define a union type of string literals to strictly restrict the possible transaction statuses.
export type TransactionStatus = 'pending_acknowledgment' | 'acknowledged' | 'rejected' | 'flagged';

// Define a union type of string literals to limit the category to known values.
export type TransactionCategory = 'expense' | 'advance' | 'reimbursement' | 'collection' | 'other';

// Declare a type-safe blueprint for a Transaction object using an interface.
export interface Transaction {
  // Enforces 'id' to be text.
  id: string;
  // Enforces 'userId' to be text.
  userId: string;
  // 'amount: number;' restricts this field strictly to numeric values (no strings or booleans).
  amount: number;
  // Uses our custom type above, ensuring 'category' is strictly one of the allowed strings.
  category: TransactionCategory;
  // Enforces 'status' to be one of the exact strings from TransactionStatus.
  status: TransactionStatus;
  // Enforces 'description' to be text.
  description: string;
  // Ensures the timestamp is a valid JavaScript Date object.
  createdAt: Date;
  // Ensures the update timestamp is a valid JS Date object.
  updatedAt: Date;
}

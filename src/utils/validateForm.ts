// Utility to validate form data
export function validateForm(data: Record<string, any>): boolean {
  // Simple validation placeholder
  return Object.values(data).every(Boolean);
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export function validateTask(
  title: string,
  description: string
): ValidationResult {

  const errors: string[] = [];

  if (!title.trim()) {
    errors.push("Task title is required.");
  }

  if (title.trim().length < 3) {
    errors.push("Task title must be at least 3 characters.");
  }

  if (title.trim().length > 100) {
    errors.push("Task title cannot exceed 100 characters.");
  }

  if (!description.trim()) {
    errors.push("Task description is required.");
  }

  if (description.trim().length < 10) {
    errors.push("Task description must be at least 10 characters.");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
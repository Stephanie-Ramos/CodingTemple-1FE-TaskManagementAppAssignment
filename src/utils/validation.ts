// Creates and exports a TypeScript interface named ValidationResult
// An interface defines the structure (shape) of an object
export interface ValidationResult {
  isValid: boolean;
  // stores an array of errors
  errors: string[];
} 

// Validation Function 
// This function checks whether the task information entered by the user is valid.
export function validateTask(
  title: string,
  description: string
  // Specifies the function's return type. It tells TypeScript that this function will return an object matching the ValidationResult interface
): ValidationResult {

  // Creates an empty array named errors.
  // This array stores all validation error messages.
  const errors: string[] = [];

  // Checks whether the title is empty
  if (!title.trim()) {
    // Adds an error message to the array
    errors.push("Task title is required.");
  }

  // Checks whether the title contains fewer than 3 characters
  if (title.trim().length < 3) {
    // Adds another error message
    errors.push("Task title must be at least 3 characters.");
  }

  // Checks whether the title exceeds 100 characters
  if (title.trim().length > 100) {
    errors.push("Task title cannot exceed 100 characters.");
  }

  // Checks whether the description is empty after removing extra spaces
  if (!description.trim()) {
    errors.push("Task description is required.");
  }

  // Checks whether the description contains fewer than 10 characters
  if (description.trim().length < 10) {
    errors.push("Task description must be at least 10 characters.");
  }

  return {
    // Checks whether the errors array is empty
    isValid: errors.length === 0,
    // Returns the entire array of error messages
    errors,
  };
}

// The validation.ts file centralizes all task validation logic into one reusable 
// function. It defines the ValidationResult interface to specify the structure of 
// the validation result, including whether the input is valid and any associated 
// error messages. The validateTask() function checks that the task title and 
// description are not empty, ensures the title is between 3 and 100 characters, 
// and verifies that the description contains at least 10 characters. Any validation 
// errors are collected in an array, and the function returns an object indicating 
// whether the input passed validation along with all relevant error messages. This 
// allows both the Create Task and Edit Task pages to share the same validation rules, 
// making the code more consistent and easier to maintain.
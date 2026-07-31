export interface Task {
    id: number;
    title: string;
    description: string;
    completed: boolean;
};

// An interface defines the shape of an object. It tells TypeScript what properties
//  an object must have and what type each property is.
// The export keyword makes the interface available to other files.
// define once
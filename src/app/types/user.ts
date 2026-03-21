export interface User {
  id: string; // Unique identifier for the user
  firstName: string;
  lastName: string;
  address: string;
  timestamp?: string; // Optional property to hold the timestamp of the last update
  fullName?: string; // Optional property to hold the computed full name
}

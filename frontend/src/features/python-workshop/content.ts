export const workshopPath = "/community/events/python-ai-workshop-2027";

export type Mentor = {
  name: string;
  role: string;
  experience: string;
  photo: string;
  profile: string;
};

// Add profiles only after the organisers have confirmed each mentor and photo.
export const confirmedMentors: Mentor[] = [];

export const outcomes = [
  "Python programming fundamentals",
  "Functions, data structures and error handling",
  "Working with APIs and JSON",
  "Building AI-powered applications with Python",
  "Introduction to agentic workflows",
  "Testing, debugging and publishing projects on GitHub",
];

export const schedule = [
  ["9:00–10:30 AM", "Python fundamentals", "Introduction to AI agents"],
  ["10:30 AM–12:00 PM", "Functions and data structures", "Building AI workflows"],
  ["12:00–1:00 PM", "Lunch break", "Lunch break"],
  ["1:00–2:30 PM", "APIs and error handling", "Practical project development"],
  ["2:30–4:00 PM", "Guided Python exercises", "Testing and project demonstration"],
];

export const audience = [
  "University students and recent graduates",
  "Aspiring software engineers",
  "Complete programming beginners",
  "Early-career developers",
  "Women interested in technology",
  "Individuals from underserved communities",
];

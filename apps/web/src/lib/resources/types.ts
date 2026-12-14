/** The kinds of study material the library holds. */
export const RESOURCE_TYPES = [
  "notes",
  "study-material",
  "previous-year-questions",
  "link",
] as const;

export type ResourceType = (typeof RESOURCE_TYPES)[number];

export const RESOURCE_TYPE_LABELS: Record<ResourceType, string> = {
  notes: "Notes",
  "study-material": "Study material",
  "previous-year-questions": "Previous-year questions",
  link: "Link",
};

/** Where a resource can be opened. Until uploads and moderation exist, every
 * resource is a `placeholder`: never invent a live file or download URL. */
export type ResourceLocation =
  { kind: "placeholder" } | { kind: "external"; url: string };

export type Resource = {
  id: string;
  title: string;
  subject: string;
  /** Degree or course the material is written for, e.g. "B.Sc. Physics". */
  course: string;
  /** Semester within the course, when the material is tied to one. */
  semester?: number;
  type: ResourceType;
  description: string;
  /** Who made or shared it, e.g. "Student contribution". */
  source: string;
  location: ResourceLocation;
};

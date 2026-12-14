import type { Resource } from "./types";

/** Sample resources for building the listing UI. They are illustrative only:
 * none points to a real file, so each uses a placeholder location. Replace
 * with data from the API once resources can be submitted. */
export const MOCK_RESOURCES: readonly Resource[] = [
  {
    id: "res-001",
    title: "Data Structures: Unit 1–3 Summary Notes",
    subject: "Data Structures",
    course: "B.Tech Computer Science",
    semester: 3,
    type: "notes",
    description:
      "Concise handwritten-style notes covering arrays, linked lists, stacks and queues, with complexity tables for each operation.",
    source: "Student contribution",
    location: { kind: "placeholder" },
  },
  {
    id: "res-002",
    title: "Engineering Mathematics II: End-Semester Papers",
    subject: "Engineering Mathematics",
    course: "B.Tech (common first year)",
    semester: 2,
    type: "previous-year-questions",
    description:
      "A set of past end-semester question papers on differential equations, Laplace transforms and vector calculus.",
    source: "University exam archive",
    location: { kind: "placeholder" },
  },
  {
    id: "res-003",
    title: "Organic Chemistry Reaction Mechanisms Guide",
    subject: "Organic Chemistry",
    course: "B.Sc. Chemistry",
    semester: 4,
    type: "study-material",
    description:
      "A structured guide to substitution, elimination and addition reactions, with worked examples and practice problems.",
    source: "Course instructor",
    location: { kind: "placeholder" },
  },
  {
    id: "res-004",
    title: "Introduction to Microeconomics Lecture Notes",
    subject: "Microeconomics",
    course: "B.A. Economics",
    semester: 1,
    type: "notes",
    description:
      "Lecture-by-lecture notes on demand and supply, elasticity, consumer choice and market structures.",
    source: "Student contribution",
    location: { kind: "placeholder" },
  },
  {
    id: "res-005",
    title: "Open Course: Linear Algebra Video Series",
    subject: "Linear Algebra",
    course: "B.Sc. Mathematics",
    type: "link",
    description:
      "A free, openly licensed lecture series on vector spaces, matrices and eigenvalues, useful alongside the syllabus.",
    source: "Open courseware",
    location: { kind: "placeholder" },
  },
  {
    id: "res-006",
    title: "Digital Electronics: Mid-Semester Question Bank",
    subject: "Digital Electronics",
    course: "B.Tech Electronics & Communication",
    semester: 3,
    type: "previous-year-questions",
    description:
      "Frequently asked mid-semester questions on number systems, Boolean algebra, K-maps and combinational circuits.",
    source: "Department question bank",
    location: { kind: "placeholder" },
  },
  {
    id: "res-007",
    title: "Financial Accounting Formula Sheet",
    subject: "Financial Accounting",
    course: "B.Com",
    semester: 2,
    type: "study-material",
    description:
      "A one-page revision sheet of key ratios, depreciation methods and journal entry rules.",
    source: "Student contribution",
    location: { kind: "placeholder" },
  },
  {
    id: "res-008",
    title: "Operating Systems Revision Notes",
    subject: "Operating Systems",
    course: "B.Tech Computer Science",
    semester: 5,
    type: "notes",
    description:
      "Revision notes on process scheduling, deadlocks, memory management and file systems, with diagrams.",
    source: "Student contribution",
    location: { kind: "placeholder" },
  },
];

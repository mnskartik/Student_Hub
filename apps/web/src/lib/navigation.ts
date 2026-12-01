export type NavItem = {
  label: string;
  href: string;
  description: string;
};

export const NAV_ITEMS: readonly NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    description: "Today's tasks, saved items and quick links in one place.",
  },
  {
    label: "Study Resources",
    href: "/resources",
    description: "Find, share and bookmark notes, guides and study material.",
  },
  {
    label: "Career",
    href: "/career",
    description: "Jobs, internships, scholarships, hackathons and events.",
  },
  {
    label: "Community",
    href: "/community",
    description: "Ask questions, share ideas and learn with other students.",
  },
  {
    label: "Planner",
    href: "/planner",
    description: "Organize tasks, schedules and exam deadlines privately.",
  },
];

export function isActivePath(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

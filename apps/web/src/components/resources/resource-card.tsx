import { ArrowRightIcon } from "@/components/icons";
import { Badge, Card } from "@/components/ui";
import { cn } from "@/lib/cn";
import { RESOURCE_TYPE_LABELS, type Resource } from "@/lib/resources/types";
import { focusRing } from "@/lib/styles";

type ResourceCardProps = {
  resource: Resource;
  className?: string;
};

/** One resource in the library: type, title, where it belongs, a short
 * description, and its source and availability. */
export function ResourceCard({ resource, className }: ResourceCardProps) {
  const { title, subject, course, semester, type, description, source } =
    resource;

  return (
    <Card className={cn("flex h-full flex-col", className)}>
      <Badge variant="accent" className="self-start">
        {RESOURCE_TYPE_LABELS[type]}
      </Badge>

      <h3 className="text-ink mt-4 text-lg leading-snug font-semibold">
        {title}
      </h3>

      <dl className="text-muted mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm">
        <div>
          <dt className="sr-only">Subject</dt>
          <dd className="text-body font-medium">{subject}</dd>
        </div>
        <div>
          <dt className="sr-only">Course</dt>
          <dd>{course}</dd>
        </div>
        {semester !== undefined && (
          <div>
            <dt className="sr-only">Semester</dt>
            <dd>Semester {semester}</dd>
          </div>
        )}
      </dl>

      <p className="text-body mt-4 line-clamp-3 text-[15px] leading-relaxed">
        {description}
      </p>

      <div className="mt-auto pt-6">
        <div className="border-line flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t pt-4 text-sm">
          <p className="text-muted">
            <span className="sr-only">Source: </span>
            {source}
          </p>
          <ResourceAvailability resource={resource} />
        </div>
      </div>
    </Card>
  );
}

function ResourceAvailability({ resource }: { resource: Resource }) {
  const { location } = resource;

  if (location.kind === "placeholder") {
    return <span className="text-muted italic">Link coming soon</span>;
  }

  return (
    <a
      href={location.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "text-accent hover:text-accent-hover inline-flex items-center gap-1 rounded font-medium",
        focusRing,
      )}
    >
      Open resource
      <span className="sr-only">: {resource.title} (opens in a new tab)</span>
      <ArrowRightIcon className="size-4" />
    </a>
  );
}

// [ERR-TYP-10] Type Error: Wrong prop type ('count' expects number) and missing required prop ('label')
interface BadgeProps {
  label: string;
  count: number;
}

function StatusBadge({ label, count }: BadgeProps) {
  return (
    <span>
      {label}: {count}
    </span>
  );
}

export function BrokenBadgeUsage() {
  return <StatusBadge label="Status" count={10} />;
}

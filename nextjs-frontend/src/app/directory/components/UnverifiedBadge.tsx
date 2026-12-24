import "@/styles/directory/verification.css";

export default function UnverifiedBadge({ className, label = "Unverified" }: {
  className?: string;
  label?: string;
}) {
  return (
    <button className={className ? `${className} tc-unverified` : "tc-unverified"} type="button" disabled>
      {label}
    </button>
  );
}

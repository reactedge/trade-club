import styles from "@/styles/directory/verification.module.css";

export default function UnverifiedBadge({ className, label = "Unverified" }: {
  className?: string;
  label?: string;
}) {
  return (
    <button className={className ? `${className} ${styles.badge}` : styles.badge} type="button" disabled>
      {label}
    </button>
  );
}

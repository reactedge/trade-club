import styles from "@/styles/directory/verification.module.css";

export default function UnverifiedBadge({ verified }: { verified?: boolean }) {
  return verified === true ? null : <span className={styles.badge}>Unverified</span>;
}

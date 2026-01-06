export default function Button({
  children,
  onClick,
  variant = "primary",
}) {
  const base =
    "px-6 py-3 rounded-xl font-semibold transition-all duration-200 focus:outline-none";

  const styles = {
    primary:
      "bg-primary text-black hover:brightness-110 active:scale-95",
    secondary:
      "border border-border text-textPrimary hover:bg-surface",
  };

  return (
    <button onClick={onClick} className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
}

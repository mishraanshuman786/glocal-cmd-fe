
interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  size?: "sm" | "md";
}

export function ToggleSwitch({
  checked,
  onChange,
  disabled = false,
  size = "md",
}: ToggleSwitchProps) {
  const dimensions =
    size === "sm"
      ? {
          track: "h-5 w-9",
          thumb: "h-3.5 w-3.5",
          translate: "translate-x-4",
          initial: "translate-x-0.5",
        }
      : {
          track: "h-6 w-11",
          thumb: "h-4 w-4",
          translate: "translate-x-5",
          initial: "translate-x-1",
        };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={(event) => {
        event.stopPropagation();
        onChange(!checked);
      }}
      className={`relative inline-flex shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#0879bd] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
        dimensions.track
      } ${checked ? "bg-[#0879bd]" : "bg-slate-300"}`}
    >
      <span
        className={`inline-block rounded-full bg-white shadow-sm transition-transform duration-200 ${
          dimensions.thumb
        } ${checked ? dimensions.translate : dimensions.initial}`}
      />
    </button>
  );
}

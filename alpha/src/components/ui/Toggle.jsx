// Shared boolean-setting switch — reuse for any on/off governance control.
// Always pair with a text label of the current state; never rely on
// switch position alone to convey it.
// Knob position uses flex justify (not translate) so it can never overflow
// the track regardless of font-size/zoom — translate-based knobs drifted
// outside the pill at some zoom levels.
export function Toggle({ checked, onToggle, disabled = false }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={onToggle}
      className={`box-content flex h-4 w-8 shrink-0 items-center rounded-full p-0.5 transition-colors disabled:opacity-40 ${checked ? 'justify-end bg-indigo' : 'justify-start bg-slate-200'}`}
    >
      <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-white shadow" />
    </button>
  )
}

export default Toggle

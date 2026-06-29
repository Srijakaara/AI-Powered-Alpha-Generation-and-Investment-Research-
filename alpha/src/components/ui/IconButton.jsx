export function IconButton({ icon: Icon, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded text-slate-500 transition-colors hover:bg-slate-100"
    >
      <Icon size={16} />
    </button>
  )
}

export default IconButton

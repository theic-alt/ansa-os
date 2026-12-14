// Settings page for ANSA Studio (browser preferences and local storage management).
const Title = ({ t, sub }) => (
  <div className="mb-5">
    <h3 className="font-sans font-semibold tracking-tight text-lg text-zinc-950">{t}</h3>
    {sub && <p className="text-[13px] text-zinc-600 mt-1 leading-relaxed">{sub}</p>}
  </div>
);

export function SettingsPage({ prefs, setPrefs, onClear }) {
  const Toggle = ({ k, label, sub }) => (
    <label className="flex items-center justify-between gap-4 p-4 rounded-xl border border-zinc-200 cursor-pointer">
      <span>
        <span className="block text-[13px] font-semibold text-zinc-950">{label}</span>
        <span className="block text-[12px] text-zinc-500">{sub}</span>
      </span>
      <span className={`w-10 h-6 rounded-full p-0.5 transition-colors ${prefs[k] ? 'bg-zinc-950' : 'bg-zinc-300'}`}>
        <span className={`block w-5 h-5 rounded-full bg-white transition-transform ${prefs[k] ? 'translate-x-4' : ''}`} />
      </span>
      <input
        type="checkbox"
        className="hidden"
        checked={!!prefs[k]}
        onChange={(e) => setPrefs({ ...prefs, [k]: e.target.checked })}
      />
    </label>
  );

  return (
    <div className="max-w-3xl space-y-3">
      <Title t="Settings" sub="Saved in this browser." />
      <Toggle k="autoRotate" label="Rotate 3D models" sub="Slowly turn the model in the 3D views." />
      <Toggle k="spinProps" label="Spin propellers" sub="Animate props and rotors in the 3D views." />
      <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40 flex items-center justify-between gap-4">
        <span>
          <span className="block text-[13px] font-semibold text-zinc-950">Clear local data</span>
          <span className="block text-[12px] text-zinc-500">Removes the saved project, checklist and activity from this browser.</span>
        </span>
        <button
          onClick={onClear}
          className="px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[12px] font-medium shrink-0"
        >
          Clear
        </button>
      </div>
    </div>
  );
}

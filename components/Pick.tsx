import type { Lang } from "@/lib/content";

export default function Pick({ name, label, options, value, onPick, lang }: {
  name: string; label: string; options: { id: string; label: Record<Lang, string> }[]; value: string; onPick: (id: string) => void; lang: Lang;
}) {
  return (
    <fieldset className="pick">
      <legend>{label}</legend>
      {options.map((o) => (
        <label key={o.id}>
          <input type="radio" name={name} checked={value === o.id} onChange={() => onPick(o.id)} />
          <span>{o.label[lang]}</span>
        </label>
      ))}
    </fieldset>
  );
}

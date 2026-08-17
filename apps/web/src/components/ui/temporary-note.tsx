import { Info } from "lucide-react";

type TemporaryNoteProps = {
  children: React.ReactNode;
};

export function TemporaryNote({ children }: TemporaryNoteProps) {
  return (
    <div className="flex gap-3 border-l-2 border-gold bg-ivory px-4 py-3 text-sm leading-6 text-ink/70">
      <Info aria-hidden="true" className="mt-0.5 shrink-0 text-burgundy" size={18} />
      <p>{children}</p>
    </div>
  );
}

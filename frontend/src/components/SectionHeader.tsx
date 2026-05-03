type SectionHeaderProps = {
  kicker: string;
  title: string;
  copy?: string;
};

export function SectionHeader({ kicker, title, copy }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-xs font-black uppercase text-acid">{kicker}</p>
        <h2 className="mt-2 font-display text-4xl uppercase leading-none text-bone sm:text-6xl">
          {title}
        </h2>
      </div>
      {copy && <p className="max-w-xl text-sm leading-6 text-bone/62">{copy}</p>}
    </div>
  );
}

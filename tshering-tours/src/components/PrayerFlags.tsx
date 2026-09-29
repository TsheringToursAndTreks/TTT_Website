/* The five prayer-flag colours in traditional order, each carrying one
   syllable of Om Mani Padme Hum in its traditional letter colour. */
const FLAGS = [
  { bg: "#2f3d8f", syllable: [{ text: "ཨོཾ", color: "#8fd0f5" }] }, // OM, blue
  { bg: "#f4f1e6", syllable: [{ text: "མ", color: "#3fa84a" }] }, // MA, white
  { bg: "#d8262c", syllable: [{ text: "ཎི", color: "#f6e81c" }] }, // NI, red
  {
    bg: "#1f7a3a",
    syllable: [
      { text: "པ", color: "#3ab4e8" },
      { text: "དྨེ", color: "#e0322e" },
    ],
  }, // PADME, green
  { bg: "#f5e61a", syllable: [{ text: "ཧཱུྃ", color: "#2f3d8f" }] }, // HUM, yellow
];

export default function PrayerFlags({
  count = 60,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      {/* the cord */}
      <div className="h-px bg-current opacity-40" />
      <div className="flex overflow-hidden gap-1 pl-1">
        {Array.from({ length: count }).map((_, i) => {
          const flag = FLAGS[i % FLAGS.length];
          return (
            <span
              key={i}
              className="h-7 w-7 shrink-0 flex items-center justify-center font-tibetan text-[11px] leading-none"
              style={{
                backgroundColor: flag.bg,
                /* a slightly frayed lower edge, like weathered cloth */
                clipPath:
                  "polygon(0 0, 100% 0, 100% 92%, 80% 100%, 60% 94%, 40% 100%, 20% 94%, 0 100%)",
              }}
            >
              {flag.syllable.map((part) => (
                <span key={part.text} style={{ color: part.color }}>
                  {part.text}
                </span>
              ))}
            </span>
          );
        })}
      </div>
    </div>
  );
}

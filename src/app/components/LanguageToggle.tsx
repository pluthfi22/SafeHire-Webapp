export type Language = "id" | "en";

export function LanguageToggle({ language, onChange, compact = false, pill = false }: { language: Language; onChange: (language: Language) => void; compact?: boolean; pill?: boolean }) {
  return (
    <div role="group" aria-label={language === "id" ? "Bahasa halaman" : "Page language"} className={`inline-flex w-fit shrink-0 gap-0.5 border border-[#00112D]/15 bg-white p-0.5 font-[Plus_Jakarta_Sans,sans-serif] ${pill ? "rounded-[40px]" : "rounded-lg"}`}>
      {(["id", "en"] as const).map((option) => (
        <button
          key={option}
          type="button"
          lang={option}
          aria-label={option === "id" ? "Bahasa Indonesia" : "English"}
          aria-pressed={language === option}
          onClick={() => onChange(option)}
          className={`min-w-11 font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0084af]! ${pill ? "rounded-[40px]" : "rounded-md"} ${compact ? `relative h-fit min-h-8 text-xs before:absolute before:inset-x-0 before:-inset-y-1.5 before:content-[''] ${option === "en" ? "pr-0 pl-0" : "px-2"}` : "min-h-11 px-2 text-sm"} ${language === option ? "bg-[#00112D] text-white" : "text-[#43516a] hover:bg-[#EBF8FE]"}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

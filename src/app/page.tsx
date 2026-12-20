import config from "@/config";
import SectionRenderer from "@/components/sections/SectionRenderer";

export default function Home() {
  return (
    <>
      {config.sections
        .filter((section) => section.enabled !== false)
        .map((section, i) => (
          <SectionRenderer key={`${section.type}-${i}`} type={section.type} variant={section.variant} />
        ))}
    </>
  );
}

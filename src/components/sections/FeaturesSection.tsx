import { FeaturesDemoClient } from "./features/FeaturesDemoClient";
import { theme } from "@/config";
import { cn, textSize } from "@/lib/utils";

/**
 * FeaturesSection Component (Server Component)
 * AI Chatbot demo section showcasing Antco's capabilities
 *
 * This is a Server Component that only renders static content (header).
 * All interactive functionality is delegated to FeaturesDemoClient.
 */
export function FeaturesSection() {
  return (
    <section className="flex flex-col items-center w-full px-4 sm:px-6 md:px-8 lg:px-16 py-12 md:py-16 lg:py-[100px] gap-8 md:gap-12 lg:gap-16">
      <SectionHeader />
      <FeaturesDemoClient />
    </section>
  );
}

/**
 * Section Header Component
 * Static header content - title and description
 */
function SectionHeader() {
  return (
    <header className="flex flex-col items-center gap-5 text-center w-full">
      <h2
        className={cn(
          "font-semibold leading-[130%]",
          textSize({
            base: "[28px]",
            md: "[40px]",
            lg: "[56px]",
          })
        )}
        style={{ color: theme.colors.brand.secondary }}
      >
        Khám Phá Sức Mạnh Chatbot AI Cùng Antco
      </h2>
      <p
        className={cn(
          "max-w-[1106px] leading-[160%]",
          textSize({
            base: "[14px]",
            md: "base",
            lg: "[20px]",
          })
        )}
        style={{ color: theme.colors.text.secondary }}
      >
        Trợ lý ảo Antco kết hợp công nghệ NLP tiên tiến, giúp người dùng tương
        tác liền mạch với Trợ lý ảo Antco. Tham gia demo để chứng kiến sức mạnh
        của trí tuệ nhân tạo trong việc tối ưu hóa năng suất làm việc!
      </p>
    </header>
  );
}

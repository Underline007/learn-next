
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { theme, gradients } from "@/config";
import { cn, textSize } from "@/lib/utils";

/**
 * AboutUsSection Component
 * Call-to-action section showcasing Antco's solutions
 *
 * Features:
 * - Gradient background with decorative elements
 * - Responsive layout with cube image positioning
 * - CTA button for user engagement
 */
export function AboutUsSection() {
  return (
    <section className="px-4 md:px-8 2xl:px-0">
      <div
        className={cn(
          "relative mx-auto overflow-hidden isolate",
          "max-w-[1518px] rounded-[24px] md:rounded-[32px]",
          gradients.primary,
          "p-6 md:p-8 lg:px-[60px] lg:py-[60px]",
          "h-[527px] md:h-auto lg:h-[404px]"
        )}
      >
        <BackgroundLogo />
        <CubeImage />
        <ContentSection />
      </div>
    </section>
  );
}

/**
 * Background Logo Component
 * Decorative logo element positioned in the background
 */
function BackgroundLogo() {
  return (
    <Image
      src="/images/antco_mono_logo.png"
      alt=""
      width={630}
      height={630}
      priority={false}
      aria-hidden
      className={cn(
        "pointer-events-none select-none",
        "absolute -z-0",
        "left-24 md:left-32",
        "top-[-0%] md:top-[-0%]",
        "w-[50%] md:w-[35%] lg:w-[25%]",
        "h-auto opacity-100"
      )}
    />
  );
}

/**
 * Cube Image Component
 * Decorative 3D cube image with responsive positioning
 */
function CubeImage() {
  return (
    <div
      className={cn(
        "absolute z-10",
        "bottom-0 left-1/2 -translate-x-1/2",
        "w-[55%] max-w-[260px]",
        "sm:w-[50%] sm:max-w-[300px]",
        "md:w-[20%] md:max-w-[340px]",
        "md:left-auto md:right-6 md:translate-x-0",
        "lg:top-1/2 lg:right-10 lg:left-auto",
        "lg:-translate-y-1/2 lg:translate-x-0",
        "lg:w-[28%] lg:max-w-[400px]"
      )}
    >
      <Image
        src="/images/cube.png"
        alt="cube image"
        width={418}
        height={359}
        className="w-full h-auto object-contain"
        priority={false}
      />
    </div>
  );
}

/**
 * Content Section Component
 * Main text content and CTA button
 */
function ContentSection() {
  return (
    <div className="relative z-20 max-w-[812px]">
      <h2
        className={cn(
          "text-white font-semibold leading-[1.3]",
          textSize({
            base: "[20px]",
            sm: "[24px]",
            md: "[32px]",
            lg: "[40px]",
          })
        )}
      >
        Khai mở ra giải pháp phù hợp nhất cho{" "}
        <br className="hidden md:block" />
        tổ chức của bạn
      </h2>

      <p
        className={cn(
          "mt-3 md:mt-4",
          "text-[#C2D9FF]",
          textSize({
            base: "[14px]",
            md: "[18px]",
            lg: "[20px]",
          }),
          "leading-[1.43] md:leading-[1.6] lg:leading-8",
          "max-w-[812px]"
        )}
      >
        Hệ sinh thái Antco cung cấp giải pháp chuyển đổi số và AI tùy chỉnh,
        giúp tổ chức tối ưu vận hành, nâng cao trải nghiệm người dùng và đạt
        hiệu quả bền vững.
      </p>

      <Button
        withArrow
        className={cn(
          "mt-5 md:mt-6 h-14 px-6 rounded-full",
          "bg-white hover:bg-white/90",
          "w-full md:w-auto"
        )}
        style={{ color: theme.colors.text.primary }}
      >
        Tìm hiểu thêm
      </Button>
    </div>
  );
}

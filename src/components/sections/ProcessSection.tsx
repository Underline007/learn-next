"use client";

import * as React from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { useInView } from "framer-motion";
import { processSteps } from "@/config/data";
import { theme } from "@/config";
import { cn, textSize } from "@/lib/utils";
import type { ProcessStep } from "@/types";

const TYPEWRITER_CONFIG = {
  titleSpeed: 25,
  descSpeed: 12,
  delayOffset: 200,
  stepDelay: 250,
} as const;

/**
 * ProcessSection Component
 * Four-step development process with typewriter animation
 *
 * Features:
 * - Typewriter text animation on scroll
 * - Responsive layout (mobile: vertical, desktop: circular)
 * - Process diagram visualization
 */
export function ProcessSection() {
  return (
    <section
      className="w-full pb-10 md:pb-12 xl:pb-0 overflow-x-hidden min-h-[1200px] xl:min-h-[1200px]"
      style={{ backgroundColor: theme.colors.background.ice }}
    >
      <div className="mx-auto max-w-[1918px] px-4 md:px-6 relative">
        <SectionHeader />
        <ProcessDiagram />
      </div>
    </section>
  );
}

/**
 * Section Header Component
 * Title and description
 */
function SectionHeader() {
  return (
    <header className="text-center mx-auto max-w-[1006px] pt-8 md:pt-12 xl:pt-[100px] mb-8 md:mb-10 xl:mb-6">
      <h2
        className={cn(
          "font-semibold leading-[1.3] mb-3 md:mb-4",
          textSize({ base: "[28px]", md: "[40px]", xl: "[56px]" })
        )}
        style={{ color: theme.colors.brand.secondary }}
      >
        Quy trình phát triển 4 bước
      </h2>
      <p
        className={cn(
          "mx-auto",
          textSize({ base: "sm", md: "base", xl: "[20px]" }),
          "xl:leading-8"
        )}
        style={{ color: theme.colors.text.secondary }}
      >
        Antco cung cấp quy trình phát triển AI linh hoạt, giúp doanh nghiệp dễ
        dàng tích hợp AI vào các hệ thống hiện có như CRM, ERP và nền tảng
        thương mại điện tử.
      </p>
    </header>
  );
}

/**
 * Process Diagram Component
 * Main diagram with process image and step cards
 */
function ProcessDiagram() {
  return (
    <div
      className={cn(
        "relative mx-auto max-w-[1918px]",
        "[--img-shift:clamp(5px,1.6vw,28px)]",
        "[--d:380px] md:[--d:520px] xl:[--d:clamp(440px,42vw,680px)]",
        "[--card-w:clamp(300px,26vw,356px)]",
        "[--gap-x:clamp(16px,2vw,24px)]",
        "[--icon-gap:clamp(10px,1.2vw,16px)]",
        "[--icon:clamp(60px,9vw,72px)]",
        "xl:h-[calc(var(--d)+180px)]"
      )}
    >
      <ProcessImage />
      <MobileTabletLayout />
      <DesktopLayout />
    </div>
  );
}

/**
 * Process Image Component
 * Central process diagram image
 */
function ProcessImage() {
  return (
    <Image
      src="/images/process.svg"
      alt="Process"
      priority
      width={680}
      height={680}
      className="block mx-auto mt-6 md:mt-8 xl:mt-0 xl:absolute xl:left-1/2 xl:-translate-x-1/2"
      style={{
        width: "var(--d)",
        height: "var(--d)",
        top: "calc(52% - var(--d)/2 - min(40px, calc(var(--d)*0.00005)) + var(--img-shift))",
      }}
    />
  );
}

/**
 * Mobile and Tablet Layout
 * Vertical stack layout for small screens
 */
function MobileTabletLayout() {
  return (
    <div className="xl:hidden mt-8 md:mt-10 space-y-5 md:space-y-6">
      {processSteps.map((step) => (
        <div key={step.id} className="flex items-start gap-[var(--icon-gap)]">
          <IconBadge src={step.icon} alt={step.title} />
          <div className="flex-1">
            <StepCard step={step} delay={calculateDelay(step.id)} />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Desktop Layout
 * Circular layout with cards positioned around diagram
 */
function DesktopLayout() {
  const positions = [
    { top: "calc(var(--d)*0.083)", side: "left", align: "right" as const },
    { top: "calc(var(--d)*0.083)", side: "right", align: "left" as const },
    { top: "calc(var(--d)*0.73)", side: "left", align: "right" as const },
    { top: "calc(var(--d)*0.73)", side: "right", align: "left" as const },
  ];

  return (
    <div className="hidden xl:block">
      {processSteps.map((step, index) => (
        <div
          key={step.id}
          className="absolute max-w-full"
          style={{
            left:
              positions[index].side === "left"
                ? "calc(50% - var(--d)/2 - var(--gap-x))"
                : "calc(50% + var(--d)/2 + var(--gap-x))",
            top: `calc(50% - var(--d)/2 + ${positions[index].top})`,
            width: "min(100%, var(--card-w))",
            transform:
              positions[index].side === "left" ? "translateX(-100%)" : "none",
          }}
        >
          <StepCard
            step={step}
            delay={calculateDelay(step.id)}
            align={positions[index].align}
          />
        </div>
      ))}
    </div>
  );
}

/**
 * Step Card Component
 * Individual step card with typewriter animation
 */
interface StepCardProps {
  step: ProcessStep;
  align?: "left" | "right";
  className?: string;
  delay?: number;
}

function StepCard({
  step,
  align = "left",
  className = "",
  delay = 0,
}: StepCardProps) {
  const descDelay =
    delay +
    step.title.length * TYPEWRITER_CONFIG.titleSpeed +
    TYPEWRITER_CONFIG.delayOffset;

  return (
    <Card
      className={cn(
        "border-2 border-white shadow-sm overflow-hidden w-full",
        "rounded-[12px] p-3",
        "sm:rounded-[14px] sm:p-4",
        "md:rounded-[16px] md:p-5",
        "lg:rounded-[20px] lg:p-6",
        "xl:rounded-[24px] xl:p-8",
        className
      )}
      style={{ backgroundColor: theme.colors.background.paleBlue }}
    >
      <div className={align === "right" ? "xl:text-right" : ""}>
        <Typewriter
          as="h3"
          text={step.title}
          startDelay={delay}
          speed={TYPEWRITER_CONFIG.titleSpeed}
          className={cn(
            "font-semibold mb-2",
            textSize({
              base: "[16px]",
              md: "[20px]",
              lg: "[24px]",
            }),
            "leading-[22px] md:leading-[24px] lg:leading-[32px]"
          )}
          style={{ color: theme.colors.text.primary }}
        />
        <Typewriter
          as="p"
          text={step.description}
          startDelay={descDelay}
          speed={TYPEWRITER_CONFIG.descSpeed}
          className={cn(
            textSize({
              base: "[13px]",
              md: "[14px]",
              lg: "[15px]",
              xl: "[16px]",
            }),
            "leading-5 md:leading-6 lg:leading-[22px] xl:leading-[24px]"
          )}
          style={{ color: theme.colors.text.secondary }}
        />
      </div>
    </Card>
  );
}

/**
 * Icon Badge Component
 * Icon container with border for process steps
 */
interface IconBadgeProps {
  src: string;
  alt: string;
}

function IconBadge({ src, alt }: IconBadgeProps) {
  return (
    <div
      className="flex items-center justify-center bg-white border-[6px] border-white/40 rounded-full shrink-0"
      style={{ width: "var(--icon)", height: "var(--icon)" }}
    >
      <Image src={src} alt={alt} width={34} height={34} />
    </div>
  );
}

/**
 * Typewriter Component
 * Animated typewriter effect for text
 */
interface TypewriterProps {
  text: string;
  startDelay?: number;
  speed?: number;
  className?: string;
  as?: React.ElementType;
  style?: React.CSSProperties;
}

function Typewriter({
  text,
  startDelay = 0,
  speed = 30,
  className = "",
  as: Tag = "span",
  style,
}: TypewriterProps) {
  const ref = React.useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    let timer: number | NodeJS.Timeout;
    let raf: number | NodeJS.Timeout;

    const start = () => {
      timer = setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            clearInterval(timer);
            return c;
          }
          return c + 1;
        });
      }, speed);
    };

    if (startDelay > 0) {
      raf = setTimeout(start, startDelay);
    } else {
      start();
    }

    return () => {
      clearInterval(timer);
      clearTimeout(raf);
    };
  }, [inView, startDelay, speed, text.length]);

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ ...style, wordBreak: "break-word", overflowWrap: "anywhere" }}
    >
      {text.slice(0, count)}
      {count < text.length && (
        <span
          className="inline-block w-[1px] align-baseline animate-pulse h-[1em] translate-y-[2px] ml-[2px]"
          style={{ backgroundColor: theme.colors.text.primary }}
        />
      )}
    </Tag>
  );
}

/**
 * Calculate animation delay for each step
 */
function calculateDelay(stepId: number): number {
  return (stepId - 1) * TYPEWRITER_CONFIG.stepDelay;
}

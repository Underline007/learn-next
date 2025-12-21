"use client";

import * as React from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { productCards, solutionCards } from "@/config/data";
import { theme, gradients } from "@/config";
import { cn, textSize } from "@/lib/utils";
import type { SolutionCard as SolutionCardType } from "@/types";

type TabType = "product" | "solution";

/**
 * SolutionsSection Component
 * Displays products and solutions with tab switching functionality
 *
 * Features:
 * - Tab-based navigation between products and solutions
 * - Responsive grid layout
 * - Hover effects on cards
 */
export function SolutionsSection() {
  const [activeTab, setActiveTab] = React.useState<TabType>("product");
  const cards = activeTab === "product" ? productCards : solutionCards;

  return (
    <section className="w-full bg-white">
      <div
        className={cn(
          "mx-auto px-4 sm:px-6 lg:px-10 xl:px-6 2xl:px-0",
          "max-w-screen-xl xl:max-w-[calc(100vw-48px)] 2xl:max-w-[1520px]",
          "py-12 md:py-16 lg:py-24"
        )}
      >
        <SectionHeader activeTab={activeTab} onTabChange={setActiveTab} />
        <CardsGrid cards={cards} />
      </div>
    </section>
  );
}

/**
 * Section Header Component
 * Title, description, and tab buttons
 */
interface SectionHeaderProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

function SectionHeader({ activeTab, onTabChange }: SectionHeaderProps) {
  return (
    <header className="max-w-[1005px] mx-auto text-center flex flex-col gap-3 md:gap-5">
      <h2
        className={cn(
          "font-semibold leading-[130%]",
          textSize({ base: "[24px]", md: "[40px]", lg: "[56px]" })
        )}
        style={{ color: theme.colors.brand.secondary }}
      >
        {activeTab === "product"
          ? "Antco - Dịch vụ & Giải pháp"
          : "Antco - Giải pháp công nghệ"}
      </h2>

      <p
        className={cn(
          "leading-[160%]",
          textSize({ base: "sm", md: "base", lg: "[20px]" })
        )}
        style={{ color: theme.colors.text.secondary }}
      >
        Antco cung cấp các giải pháp AI thiết thực thúc đẩy tăng trưởng kinh
        doanh.
      </p>

      <TabButtons activeTab={activeTab} onTabChange={onTabChange} />
    </header>
  );
}

/**
 * Tab Buttons Component
 * Product and Solution tab switchers
 */
interface TabButtonsProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

function TabButtons({ activeTab, onTabChange }: TabButtonsProps) {
  return (
    <div className="flex gap-4 justify-center mt-4">
      <TabButton
        active={activeTab === "product"}
        onClick={() => onTabChange("product")}
      >
        Sản phẩm
      </TabButton>
      <TabButton
        active={activeTab === "solution"}
        onClick={() => onTabChange("solution")}
      >
        Giải pháp
      </TabButton>
    </div>
  );
}

/**
 * Tab Button Component
 * Individual tab button with active state styling
 */
interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

function TabButton({ active, onClick, children }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-6 py-3 rounded-full font-semibold text-base transition-colors",
        active ? gradients.primary + " text-white" : ""
      )}
      style={!active ? { color: theme.colors.brand.primary } : undefined}
    >
      {children}
    </button>
  );
}

/**
 * Cards Grid Component
 * Responsive grid layout for solution cards
 */
interface CardsGridProps {
  cards: SolutionCardType[];
}

function CardsGrid({ cards }: CardsGridProps) {
  return (
    <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-8 xl:gap-x-6">
      {cards.map((card) => (
        <div
          key={card.id}
          className={cn(
            "w-full sm:w-[calc(50%-0.75rem)]",
            "lg:basis-[calc((100%-72px)/4)] lg:max-w-[calc((100%-72px)/4)]",
            "2xl:basis-[356px] 2xl:max-w-[356px]"
          )}
        >
          <SolutionCard {...card} />
        </div>
      ))}
    </div>
  );
}

/**
 * Solution Card Component
 * Individual card displaying solution/product information
 */
function SolutionCard({ icon, title, description }: SolutionCardType) {
  return (
    <Card
      className={cn(
        "relative isolate flex flex-col items-start",
        "p-5 md:p-6 lg:p-6 xl:p-7 2xl:p-8",
        "gap-5 md:gap-6 lg:gap-6 xl:gap-7 2xl:gap-9",
        "rounded-[20px] lg:rounded-[24px] 2xl:rounded-[32px]",
        "bg-[rgba(43,144,250,0.07)] border-2 shadow-none h-full w-full",
        "transition-transform duration-150 will-change-transform",
        "hover:-translate-y-0.5 hover:shadow-md"
      )}
    >
      <Card.Content className="p-0 flex flex-col gap-5 md:gap-6 lg:gap-6 xl:gap-7 2xl:gap-9 flex-1">
        <CardIcon icon={icon} title={title} />
        <CardContent title={title} description={description} />
      </Card.Content>
    </Card>
  );
}

/**
 * Card Icon Component
 * Icon container with responsive sizing
 */
interface CardIconProps {
  icon: string;
  title: string;
}

function CardIcon({ icon, title }: CardIconProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-white z-10",
        "w-[60px] h-[60px]",
        "lg:w-[70px] lg:h-[70px]",
        "xl:w-[80px] xl:h-[80px]",
        "2xl:w-[100px] 2xl:h-[100px]"
      )}
    >
      <Image
        src={icon}
        alt={title}
        width={56}
        height={56}
        className={cn(
          "w-[28px] h-[28px]",
          "lg:w-[36px] lg:h-[36px]",
          "xl:w-[44px] xl:h-[44px]",
          "2xl:w-[56px] 2xl:h-[56px]"
        )}
      />
    </div>
  );
}

/**
 * Card Content Component
 * Title and description text
 */
interface CardContentProps {
  title: string;
  description: string;
}

function CardContent({ title, description }: CardContentProps) {
  return (
    <div className="flex flex-col gap-2 flex-1">
      <h3
        className={cn(
          "font-semibold",
          textSize({
            base: "[14px]",
            lg: "[15px]",
            xl: "[18px]",
            "2xl": "[24px]",
          }),
          "leading-[18px] lg:leading-[20px] xl:leading-[22px] 2xl:leading-[28px]"
        )}
        style={{ color: theme.colors.text.primary }}
      >
        {title}
      </h3>
      <p
        className={cn(
          "flex-1",
          textSize({
            base: "[12px]",
            lg: "[13px]",
            xl: "[14px]",
            "2xl": "[14px]",
          }),
          "leading-[16px] lg:leading-[18px] xl:leading-[20px] 2xl:leading-[22px]"
        )}
        style={{ color: theme.colors.text.secondary }}
      >
        {description}
      </p>
    </div>
  );
}

"use client";

import * as React from "react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { partnerLogos } from "@/config/data";
import { gradients } from "@/config";
import { cn } from "@/lib/utils";
import type { PartnerLogo } from "@/types";

const ANIMATION_SPEED = 80; // pixels per second

/**
 * PartnersSection Component
 * Animated infinite scrolling logo carousel showcasing partners
 *
 * Features:
 * - Smooth infinite scroll animation
 * - Responsive logo sizing
 * - Gradient fade edges for visual polish
 */
export function PartnersSection() {
  const controls = useAnimation();
  const trackRef = useRef<HTMLDivElement>(null);
  const segmentRef = useRef<HTMLDivElement>(null);
  const [segmentWidth, setSegmentWidth] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);

  const duration = useMemo(
    () => (segmentWidth ? segmentWidth / ANIMATION_SPEED : 20),
    [segmentWidth]
  );

  // Calculate segment width after logos load
  useEffect(() => {
    if (loadedCount < partnerLogos.length) return;
    const w = segmentRef.current?.scrollWidth ?? 0;
    if (w > 0) setSegmentWidth(w);
  }, [loadedCount]);

  // Start animation when segment width is calculated
  useEffect(() => {
    if (!segmentWidth) return;
    controls.start({
      x: [-segmentWidth, 0],
      transition: {
        duration,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",
      },
    });
  }, [controls, duration, segmentWidth]);

  return (
    <section className={cn("relative py-10 sm:py-12 md:py-[40px]", gradients.primary)}>
      <Container>
        <Heading
          level={2}
          className="text-center text-white text-[20px] leading-[32px] font-bold mb-10"
        >
          Hợp tác cùng chúng tôi
        </Heading>

        <LogoCarousel
          trackRef={trackRef}
          segmentRef={segmentRef}
          controls={controls}
          onLogoLoad={() => setLoadedCount((c) => c + 1)}
        />
      </Container>
    </section>
  );
}

/**
 * Logo Carousel Component
 * Infinite scrolling carousel with fade edges
 */
interface LogoCarouselProps {
  trackRef: React.RefObject<HTMLDivElement | null>;
  segmentRef: React.RefObject<HTMLDivElement | null>;
  controls: ReturnType<typeof useAnimation>;
  onLogoLoad: () => void;
}

function LogoCarousel({
  trackRef,
  segmentRef,
  controls,
  onLogoLoad,
}: LogoCarouselProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl",
        "[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        "[-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      )}
    >
      <motion.div
        ref={trackRef}
        animate={controls}
        className="flex w-max items-center gap-6 sm:gap-8 md:gap-12 lg:gap-16 xl:gap-20 whitespace-nowrap"
      >
        <LogoSegment
          ref={segmentRef}
          logos={partnerLogos}
          keyPrefix="a"
          onLogoLoad={onLogoLoad}
        />
        <LogoSegment
          logos={partnerLogos}
          keyPrefix="b"
          onLogoLoad={onLogoLoad}
        />
      </motion.div>
    </div>
  );
}

/**
 * Logo Segment Component
 * Single segment of logos (duplicated for seamless loop)
 */
interface LogoSegmentProps {
  logos: PartnerLogo[];
  keyPrefix: string;
  onLogoLoad: () => void;
}

const LogoSegment = React.forwardRef<HTMLDivElement | null, LogoSegmentProps>(
  function LogoSegment({ logos, keyPrefix, onLogoLoad }, ref) {
    return (
      <div
        ref={ref}
        className="flex items-center gap-6 sm:gap-8 md:gap-12 lg:gap-16 xl:gap-20 pr-6"
      >
        {logos.map((logo) => (
          <LogoItem
            key={`${keyPrefix}-${logo.name}`}
            {...logo}
            onLoaded={onLogoLoad}
          />
        ))}
      </div>
    );
  }
);

/**
 * Logo Item Component
 * Individual partner logo with responsive sizing
 */
interface LogoItemProps extends PartnerLogo {
  onLoaded: () => void;
}

function LogoItem({ name, src, w, h, onLoaded }: LogoItemProps) {
  return (
    <div className="flex items-center justify-center shrink-0">
      <Image
        src={src}
        alt={name}
        width={w}
        height={h}
        className="object-contain h-6 sm:h-8 md:h-10 lg:h-12 w-auto"
        onLoad={onLoaded}
      />
    </div>
  );
}

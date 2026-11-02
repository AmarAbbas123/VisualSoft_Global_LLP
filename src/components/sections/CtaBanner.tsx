import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export interface CtaBannerProps {
  id?: string;
  heading?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
  bgImage?: string;
}

export function CtaBanner({
  id = "cta-banner",
  heading = "Need a clearer perspective on what comes next?",
  description = "Explore what these ideas could mean for the decisions ahead of you.",
  buttonText = "Talk to Us",
  buttonHref = "/contact",
  bgImage = "/images/home/cta-background.webp",
}: CtaBannerProps) {
  return (
    <section
      id={id}
      aria-label="Call to action"
      className="relative isolate overflow-hidden bg-[#0c1b2b] py-20 sm:py-24 text-white"
    >
      {/* Background Image / Overlay */}
      {bgImage && (
        <div className="absolute inset-0 -z-10 opacity-30 mix-blend-luminosity">
          <Image
            src={bgImage}
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07111c] via-[#0c1b2b]/90 to-[#07111c]/80" />

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {heading}
          </h2>
          {description && (
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {description}
            </p>
          )}
          <div className="mt-8">
            <Link href={buttonHref} className="inline-block">
              <Button
                variant="primary"
                size="lg"
                className="group flex items-center gap-2.5"
              >
                <span>{buttonText}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}


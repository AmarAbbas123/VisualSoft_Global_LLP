import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CapabilitySections from "@/components/CapabilitySections";
import CapabilityDeliveryInteractivity from "@/components/CapabilityDeliveryInteractivity";
import VideoAutoplayFix from "@/components/VideoAutoplayFix";

export interface CapabilityData {
  title: string;
  subtitle: string;
  heroHeadline: string;
  heroEmphasis: string;
  heroDescription: string;
  heroImage: string;
  heroVideo?: string;
  ctaText: string;
  overviewEyebrow: string;
  overviewTitle: string;
  overviewDescription: string;
  servicesTitle: string;
  servicesEyebrow: string;
  panels: Array<{
    number: string;
    title: string;
    description: string;
    items: string[];
  }>;
}

export const capabilitiesData: Record<string, CapabilityData> = {
  "ai-automation": {
    "title": "AI Agent Development",
    "subtitle": "AI Automation overview",
    "heroHeadline": "Automation that keeps operations",
    "heroEmphasis": "moving",
    "heroDescription": "AI-assisted workflows reducing repetitive work and improving speed across operations.",
    "heroImage": "/images/capabilities/reference-heroes/ai-automation-hero-reference-v1.webp",
    "heroVideo": "/video/v2/3.%20AI%20Agent%20Development.mp4",
    "ctaText": "Start a Project",
    "overviewEyebrow": "AI Automation overview",
    "overviewTitle": "Give repetitive work a better route",
    "overviewDescription": "Start with a real workflow. Decide what can run automatically and where a person should stay involved.",
    "servicesTitle": "Automation with a job to do",
    "servicesEyebrow": "AI Automation capabilities",
    "panels": [
      {
        "number": "01",
        "title": "Customer conversations",
        "description": "Support common interactions with a clear route to help.",
        "items": [
          "Website & WhatsApp chatbots",
          "Customer support automation",
          "Appointment booking automation",
          "Voice agent support where scoped"
        ]
      },
      {
        "number": "02",
        "title": "Sales & customer workflows",
        "description": "Connect the steps between interest and follow-up.",
        "items": [
          "Lead qualification",
          "CRM automation",
          "Sales workflow automation",
          "Email reply automation"
        ]
      },
      {
        "number": "03",
        "title": "Knowledge & assistants",
        "description": "Make approved information easier to work with.",
        "items": [
          "AI assistants & custom GPTs",
          "Knowledge base assistants",
          "Data analysis workflows",
          "Content workflow automation"
        ]
      },
      {
        "number": "04",
        "title": "Internal operations",
        "description": "Reduce repetitive tasks across everyday processes.",
        "items": [
          "HR & recruitment workflows",
          "Internal workflow automation",
          "Business process automation",
          "Machine learning where properly scoped"
        ]
      }
    ]
  },
  "software-development": {
    "title": "AI-Enabled Custom Software Development",
    "subtitle": "Software Development overview",
    "heroHeadline": "AI-Enabled Custom Software",
    "heroEmphasis": "Development",
    "heroDescription": "We design, build and support custom software with AI built into the business logic, from internal platforms and customer apps to automation, analytics and intelligent assistants. One engineering team takes you from the first workshop to post-launch support.",
    "heroImage": "/images/capabilities/reference-heroes/software-development-hero-reference-v1.webp",
    "heroVideo": "/video/v2/1.%20AI-Enabled%20Custom%20Software%20Development.mp4",
    "ctaText": "Scope Your AI Software Project",
    "overviewEyebrow": "Good software shows up in your results",
    "overviewTitle": "One team from first workshop to post-launch support",
    "overviewDescription": "Our AI-enabled custom software covers new applications, AI features added to systems you already run, automation, analytics and intelligent assistants. One team handles architecture, development, integration and support—and you own the code.",
    "servicesTitle": "What our team delivers",
    "servicesEyebrow": "Capabilities",
    "panels": [
      {
        "number": "01",
        "title": "Custom business applications",
        "description": "Web and mobile software built around workflows off-the-shelf tools can't handle.",
        "items": [
          "Web & mobile custom applications",
          "Internal platforms & customer portals",
          "Workflow-tailored business logic",
          "Full code & documentation ownership"
        ]
      },
      {
        "number": "02",
        "title": "AI integration & automation",
        "description": "Add prediction, automation or assistants without disrupting operations.",
        "items": [
          "ERP, CRM & cloud AI integration",
          "Intelligent workflow automation",
          "Document handling & automated approvals",
          "Legacy system AI modernization"
        ]
      },
      {
        "number": "03",
        "title": "Assistants, ML & vision",
        "description": "Assistants answering from your files, forecasting models and vision recognition.",
        "items": [
          "AI chatbots & intelligent assistants",
          "Predictive analytics & forecasting ML",
          "Computer vision & pattern detection",
          "Role-based access controls"
        ]
      },
      {
        "number": "04",
        "title": "Enterprise AI & retraining",
        "description": "Modular platforms with model orchestration and post-launch retraining.",
        "items": [
          "Enterprise AI data platforms",
          "Model orchestration & governance",
          "Post-launch monitoring & updates",
          "Continuous model retraining"
        ]
      }
    ]
  },
  "cloud-engineering": {
    "title": "Cloud Engineering",
    "subtitle": "Cloud Engineering overview",
    "heroHeadline": "Cloud foundations ready for continued",
    "heroEmphasis": "growth",
    "heroDescription": "Secure cloud environments supporting performance, continuity and changing business demands.",
    "heroImage": "/images/capabilities/reference-heroes/cloud-engineering-hero-reference-v1.webp",
    "heroVideo": "/video/v2/2.%20AI-Enabled%20Embedded%20System%20Design.mp4",
    "ctaText": "Plan Your Cloud",
    "overviewEyebrow": "Cloud Engineering overview",
    "overviewTitle": "Know what your platform is standing on",
    "overviewDescription": "Deployment, cost, recovery, and capacity belong in the same conversation. Build the foundation around the workload.",
    "servicesTitle": "Infrastructure, with the details joined up",
    "servicesEyebrow": "Cloud Engineering capabilities",
    "panels": [
      {
        "number": "01",
        "title": "Cloud foundations",
        "description": "Set up an environment the business can operate.",
        "items": [
          "Cloud infrastructure setup",
          "VPS & server configuration",
          "Domain, DNS & SSL setup",
          "Managed hosting support"
        ]
      },
      {
        "number": "02",
        "title": "Migration & deployment",
        "description": "Give changes a controlled route to production.",
        "items": [
          "Website & workload migration",
          "Deployment support",
          "CI/CD pipelines",
          "DevOps support"
        ]
      },
      {
        "number": "03",
        "title": "Reliability & recovery",
        "description": "Prepare for the day something needs attention.",
        "items": [
          "Monitoring setup",
          "Backup configuration",
          "Disaster recovery planning",
          "Operational documentation"
        ]
      },
      {
        "number": "04",
        "title": "Capacity & cost",
        "description": "Align infrastructure with real workload needs.",
        "items": [
          "Scaling support",
          "Cloud cost reviews",
          "Resource configuration",
          "Ongoing infrastructure support"
        ]
      }
    ]
  },
  "managed-it-services": {
    "title": "Managed IT Services",
    "subtitle": "Managed IT Services overview",
    "heroHeadline": "Managed IT Services for Reliable",
    "heroEmphasis": "Operations",
    "heroDescription": "Comprehensive 24/7 monitoring, responsive helpdesk support, and proactive infrastructure management. We manage your servers, networks, cloud environments, and security architectures so your teams stay productive and focused on core business growth.",
    "heroImage": "/images/capabilities/reference-heroes/cybersecurity-hero-reference-v1.webp",
    "heroVideo": "/video/v2/4.%20Managed%20IT%20Services.mp4",
    "ctaText": "Explore Managed Services",
    "overviewEyebrow": "Proactive Infrastructure & Support",
    "overviewTitle": "Keep your systems secure and your teams productive",
    "overviewDescription": "Delegate the daily complexity of servers, networks, cloud infrastructure, and cybersecurity. Our proactive managed IT operations ensure continuous uptime, rapid issue resolution, and enterprise-grade resilience across your digital environment.",
    "servicesTitle": "Complete infrastructure & operational care",
    "servicesEyebrow": "Managed IT capabilities",
    "panels": [
      {
        "number": "01",
        "title": "24/7 Monitoring & helpdesk",
        "description": "Continuous system surveillance and responsive technical assistance for your teams.",
        "items": [
          "Continuous 24/7 infrastructure monitoring",
          "Multi-tier helpdesk & ticketing support",
          "Rapid incident triage & resolution",
          "Proactive anomaly detection & alerting"
        ]
      },
      {
        "number": "02",
        "title": "Server & network management",
        "description": "End-to-end administration for corporate servers, networks, and communication links.",
        "items": [
          "Dedicated server setup & maintenance",
          "LAN, WAN, VPN & firewall management",
          "Network performance & bandwidth tuning",
          "Patch management & OS updates"
        ]
      },
      {
        "number": "03",
        "title": "Cloud & infrastructure operations",
        "description": "Scalable multi-cloud governance, migration support, and resource provisioning.",
        "items": [
          "AWS, Azure & multi-cloud administration",
          "Infrastructure-as-code & automation",
          "Cloud cost review & resource scaling",
          "High-availability workload orchestration"
        ]
      },
      {
        "number": "04",
        "title": "Security, backup & recovery",
        "description": "Multi-layered protection, automated backups, and business continuity planning.",
        "items": [
          "Endpoint protection & malware defense",
          "Automated offsite backups & verification",
          "Disaster recovery & continuity planning",
          "Access control reviews & compliance support"
        ]
      }
    ]
  },
  "cybersecurity": {
    "title": "Managed IT Services",
    "subtitle": "Managed IT Services overview",
    "heroHeadline": "Managed IT Services for Reliable",
    "heroEmphasis": "Operations",
    "heroDescription": "Comprehensive 24/7 monitoring, responsive helpdesk support, and proactive infrastructure management. We manage your servers, networks, cloud environments, and security architectures so your teams stay productive and focused on core business growth.",
    "heroImage": "/images/capabilities/reference-heroes/cybersecurity-hero-reference-v1.webp",
    "heroVideo": "/video/v2/4.%20Managed%20IT%20Services.mp4",
    "ctaText": "Explore Managed Services",
    "overviewEyebrow": "Proactive Infrastructure & Support",
    "overviewTitle": "Keep your systems secure and your teams productive",
    "overviewDescription": "Delegate the daily complexity of servers, networks, cloud infrastructure, and cybersecurity. Our proactive managed IT operations ensure continuous uptime, rapid issue resolution, and enterprise-grade resilience across your digital environment.",
    "servicesTitle": "Complete infrastructure & operational care",
    "servicesEyebrow": "Managed IT capabilities",
    "panels": [
      {
        "number": "01",
        "title": "24/7 Monitoring & helpdesk",
        "description": "Continuous system surveillance and responsive technical assistance for your teams.",
        "items": [
          "Continuous 24/7 infrastructure monitoring",
          "Multi-tier helpdesk & ticketing support",
          "Rapid incident triage & resolution",
          "Proactive anomaly detection & alerting"
        ]
      },
      {
        "number": "02",
        "title": "Server & network management",
        "description": "End-to-end administration for corporate servers, networks, and communication links.",
        "items": [
          "Dedicated server setup & maintenance",
          "LAN, WAN, VPN & firewall management",
          "Network performance & bandwidth tuning",
          "Patch management & OS updates"
        ]
      },
      {
        "number": "03",
        "title": "Cloud & infrastructure operations",
        "description": "Scalable multi-cloud governance, migration support, and resource provisioning.",
        "items": [
          "AWS, Azure & multi-cloud administration",
          "Infrastructure-as-code & automation",
          "Cloud cost review & resource scaling",
          "High-availability workload orchestration"
        ]
      },
      {
        "number": "04",
        "title": "Security, backup & recovery",
        "description": "Multi-layered protection, automated backups, and business continuity planning.",
        "items": [
          "Endpoint protection & malware defense",
          "Automated offsite backups & verification",
          "Disaster recovery & continuity planning",
          "Access control reviews & compliance support"
        ]
      }
    ]
  },
  "data-analytics": {
    "title": "Data & Analytics",
    "subtitle": "Data & Analytics overview",
    "heroHeadline": "Data & Analytics for Intelligent",
    "heroEmphasis": "Decisions",
    "heroDescription": "Transform complex data into actionable business intelligence. We design real-time visualization dashboards, integrate multi-source business intelligence architectures, and build predictive machine learning models that empower strategic, confident growth.",
    "heroImage": "/images/capabilities/reference-heroes/design-hero-reference-v1.webp",
    "heroVideo": "/video/v2/5.%20Data%20%26%20Analytics.mp4",
    "ctaText": "Explore Data Solutions",
    "overviewEyebrow": "Actionable Intelligence & BI",
    "overviewTitle": "Turn complex data into clear, confident decisions",
    "overviewDescription": "Fragmented data slows your business down. We integrate data from every source, build intuitive interactive dashboards, and deploy predictive models so your teams can spot opportunities and act in real time.",
    "servicesTitle": "End-to-end data intelligence & reporting",
    "servicesEyebrow": "Data & Analytics capabilities",
    "panels": [
      {
        "number": "01",
        "title": "Data visualization & reporting",
        "description": "Transform complex data into intuitive, interactive dashboards and real-time KPI reports.",
        "items": [
          "Interactive executive dashboards",
          "Real-time KPI & metric tracking",
          "Custom visual reporting tools",
          "Multi-device performance dashboards"
        ]
      },
      {
        "number": "02",
        "title": "Business Intelligence (BI)",
        "description": "Unify multi-source operational data into a centralized, single-source-of-truth architecture.",
        "items": [
          "Multi-source data warehouse integration",
          "Enterprise BI architecture setup",
          "Self-service analytics & reporting",
          "Automated insight generation"
        ]
      },
      {
        "number": "03",
        "title": "Predictive analytics & ML",
        "description": "Harness machine learning and statistical models to forecast trends and anticipate demand.",
        "items": [
          "Demand forecasting & trend analysis",
          "Customer churn & behavior modeling",
          "Algorithmic risk mitigation",
          "Predictive business modeling"
        ]
      },
      {
        "number": "04",
        "title": "Data pipeline & management",
        "description": "Clean, structure, and govern data pipelines for reliable, high-integrity analytics.",
        "items": [
          "ETL/ELT data pipeline engineering",
          "Data cleansing, validation & deduplication",
          "Cloud data warehouse architecture",
          "Data governance & security compliance"
        ]
      }
    ]
  },
  "design": {
    "title": "Data & Analytics",
    "subtitle": "Data & Analytics overview",
    "heroHeadline": "Data & Analytics for Intelligent",
    "heroEmphasis": "Decisions",
    "heroDescription": "Transform complex data into actionable business intelligence. We design real-time visualization dashboards, integrate multi-source business intelligence architectures, and build predictive machine learning models that empower strategic, confident growth.",
    "heroImage": "/images/capabilities/reference-heroes/design-hero-reference-v1.webp",
    "heroVideo": "/video/v2/5.%20Data%20%26%20Analytics.mp4",
    "ctaText": "Explore Data Solutions",
    "overviewEyebrow": "Actionable Intelligence & BI",
    "overviewTitle": "Turn complex data into clear, confident decisions",
    "overviewDescription": "Fragmented data slows your business down. We integrate data from every source, build intuitive interactive dashboards, and deploy predictive models so your teams can spot opportunities and act in real time.",
    "servicesTitle": "End-to-end data intelligence & reporting",
    "servicesEyebrow": "Data & Analytics capabilities",
    "panels": [
      {
        "number": "01",
        "title": "Data visualization & reporting",
        "description": "Transform complex data into intuitive, interactive dashboards and real-time KPI reports.",
        "items": [
          "Interactive executive dashboards",
          "Real-time KPI & metric tracking",
          "Custom visual reporting tools",
          "Multi-device performance dashboards"
        ]
      },
      {
        "number": "02",
        "title": "Business Intelligence (BI)",
        "description": "Unify multi-source operational data into a centralized, single-source-of-truth architecture.",
        "items": [
          "Multi-source data warehouse integration",
          "Enterprise BI architecture setup",
          "Self-service analytics & reporting",
          "Automated insight generation"
        ]
      },
      {
        "number": "03",
        "title": "Predictive analytics & ML",
        "description": "Harness machine learning and statistical models to forecast trends and anticipate demand.",
        "items": [
          "Demand forecasting & trend analysis",
          "Customer churn & behavior modeling",
          "Algorithmic risk mitigation",
          "Predictive business modeling"
        ]
      },
      {
        "number": "04",
        "title": "Data pipeline & management",
        "description": "Clean, structure, and govern data pipelines for reliable, high-integrity analytics.",
        "items": [
          "ETL/ELT data pipeline engineering",
          "Data cleansing, validation & deduplication",
          "Cloud data warehouse architecture",
          "Data governance & security compliance"
        ]
      }
    ]
  },
  "growth-marketing": {
    "title": "Digital Marketing Services",
    "subtitle": "Growth Marketing overview",
    "heroHeadline": "Marketing that connects visibility with",
    "heroEmphasis": "growth",
    "heroDescription": "Search, content and campaigns aligned to improve reach and marketing performance.",
    "heroImage": "/images/capabilities/reference-heroes/growth-marketing-hero-reference-v1.webp",
    "heroVideo": "/video/v2/6.%20Digital%20Marketing.mp4",
    "ctaText": "Accelerate Your Growth",
    "overviewEyebrow": "Growth Marketing overview",
    "overviewTitle": "Give attention somewhere useful to go",
    "overviewDescription": "Search, campaigns, content, and conversion work best when they follow the same customer journey.",
    "servicesTitle": "Build the whole path to conversion",
    "servicesEyebrow": "Growth Marketing capabilities",
    "panels": [
      {
        "number": "01",
        "title": "Search & discovery",
        "description": "Improve how the business appears in search.",
        "items": [
          "SEO & technical SEO",
          "Local SEO",
          "Content marketing",
          "Search Console setup"
        ]
      },
      {
        "number": "02",
        "title": "Campaigns & distribution",
        "description": "Give a defined offer the right exposure.",
        "items": [
          "Google Ads support",
          "Meta & LinkedIn Ads support",
          "Social media management",
          "Campaign planning & reporting"
        ]
      },
      {
        "number": "03",
        "title": "Conversion & measurement",
        "description": "Understand what happens after someone arrives.",
        "items": [
          "Landing page optimization",
          "Conversion rate optimization",
          "Analytics & Tag Manager setup",
          "Pixel and event tracking"
        ]
      },
      {
        "number": "04",
        "title": "Lifecycle & retention",
        "description": "Support relevant communication over time.",
        "items": [
          "Email marketing",
          "Marketing automation",
          "Funnel strategy",
          "WhatsApp marketing support"
        ]
      }
    ]
  }
};

// Backwards compatibility aliases for older URL references
capabilitiesData["cloud-infrastructure"] = capabilitiesData["cloud-engineering"];
capabilitiesData["cyber-security"] = capabilitiesData["cybersecurity"];
capabilitiesData["digital-marketing"] = capabilitiesData["growth-marketing"];
capabilitiesData["digital-marketing-services"] = capabilitiesData["growth-marketing"];
capabilitiesData["embedded-system-design"] = {
  title: "AI-Enabled Embedded System Design",
  subtitle: "Embedded System Design overview",
  heroHeadline: "AI-Enabled Embedded System Design for",
  heroEmphasis: "Smarter Devices",
  heroDescription:
    "We design embedded systems with intelligence on the device itself. Hardware, firmware, connectivity and edge AI are engineered together, so your product can sense, decide and act in real time, with or without a cloud connection.",
  heroImage: "/images/capabilities/reference-heroes/cloud-engineering-hero-reference-v1.webp",
  heroVideo: "/video/v2/2.%20AI-Enabled%20Embedded%20System%20Design.mp4",
  ctaText: "Discuss Your Device",
  overviewEyebrow: "Where embedded projects go wrong",
  overviewTitle: "Three problems we design around",
  overviewDescription:
    "Hardware and software built in isolation, code that ignores hardware, and rushed validation. Running AI on the device cuts response time and keeps data local while respecting tight silicon limits.",
  servicesTitle: "Intelligence where the data is created",
  servicesEyebrow: "Embedded system services",
  panels: [
    {
      number: "01",
      title: "Custom firmware & drivers",
      description: "Write bare-metal and RTOS firmware tailored to your hardware architecture.",
      items: [
        "Custom firmware development",
        "Device driver development",
        "RTOS integration & porting",
        "Board support packages & HAL"
      ]
    },
    {
      number: "02",
      title: "IoT firmware & connectivity",
      description: "Enable wireless protocols with secure OTA update capability.",
      items: [
        "BLE, Wi-Fi, Zigbee & Matter",
        "CAN Bus, MODBUS & MQTT",
        "Secure boot & encrypted comms",
        "Secure OTA update capability"
      ]
    },
    {
      number: "03",
      title: "Embedded AI & edge compute",
      description: "Deploy ML models on edge devices optimized for power constraints.",
      items: [
        "TensorFlow Lite on edge devices",
        "Real-time sensor monitoring",
        "Predictive maintenance models",
        "Smart autonomous machine control"
      ]
    },
    {
      number: "04",
      title: "Integration, HIL & lifecycle",
      description: "Hardware, firmware and AI tested for reliable performance.",
      items: [
        "Hardware-in-the-loop (HIL) testing",
        "Bench & real-condition validation",
        "System integration & bring-up",
        "Lifecycle maintenance & updates"
      ]
    }
  ]
};
capabilitiesData["ai-enabled-embedded-system-design"] = capabilitiesData["embedded-system-design"];
capabilitiesData["managed-it-services"] = capabilitiesData["cybersecurity"];
capabilitiesData["ai-agent-development"] = capabilitiesData["ai-automation"];
capabilitiesData["data-analytics"] = capabilitiesData["design"];
capabilitiesData["custom-software-development"] = capabilitiesData["software-development"];
capabilitiesData["ai-enabled-custom-software-development"] = capabilitiesData["software-development"];

export interface CapabilityDetailPageViewProps {
  slug: string;
  data: CapabilityData;
  remainingHtml?: string;
}

/**
 * CapabilityDetailPageView
 * Clean, named page view for /capabilities/[slug].
 */
export function CapabilityDetailPageView({
  slug: _slug,
  data,
  remainingHtml,
}: CapabilityDetailPageViewProps) {
  const iconType =
    _slug === "cloud-engineering" || _slug === "cloud-infrastructure" || _slug === "embedded-system-design"
      ? "cloud"
      : _slug === "cybersecurity" || _slug === "cyber-security" || _slug === "managed-it-services"
        ? "shield"
        : _slug === "design" || _slug === "data-analytics"
          ? "layers"
          : _slug === "growth-marketing" || _slug === "digital-marketing" || _slug === "digital-marketing-services"
            ? "compass"
            : _slug === "software-development" || _slug === "custom-software-development" || _slug === "ai-enabled-custom-software-development"
              ? "code"
              : "workflow";

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="site-main flex-grow w-full bg-white"
      suppressHydrationWarning
    >
      {/* 1. Hero Section */}
      <section
        className="relative isolate flex w-full items-center overflow-hidden bg-[#020508] pb-14 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-28"
        style={{ minHeight: "100svh" }}
      >
        <div className="absolute inset-x-0 bottom-0 z-0 overflow-hidden top-0">
          {data.heroVideo ? (
            <div className="absolute inset-0 h-full w-full overflow-hidden">
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="absolute inset-0 h-full w-full object-cover object-center"
              >
                <source src={data.heroVideo} type="video/mp4" />
                <source src={decodeURI(data.heroVideo)} type="video/mp4" />
              </video>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(2,5,8,0.94)_0%,rgba(2,5,8,0.80)_36%,rgba(2,5,8,0.30)_65%,rgba(2,5,8,0.20)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(2,5,8,0.96)_0%,rgba(2,5,8,0.72)_46%,rgba(2,5,8,0.18)_78%)]"
              />
            </div>
          ) : (
            <>
              <Image
                alt={data.title}
                src={data.heroImage}
                fill
                priority
                className="object-cover object-[68%_center] sm:object-[70%_center] lg:object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(2,5,8,0.98)_0%,rgba(2,5,8,0.9)_34%,rgba(2,5,8,0.36)_58%,rgba(2,5,8,0.04)_82%)] max-lg:bg-[linear-gradient(180deg,rgba(2,5,8,0.96)_0%,rgba(2,5,8,0.72)_46%,rgba(2,5,8,0.12)_78%)]"
              />
            </>
          )}
        </div>

        <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-[47rem] text-left lg:w-[60%]">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-[#52B7FF] sm:text-sm">
              {data.title}
            </p>
            <h1 className="text-[clamp(2.5rem,3.6vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-white">
              {data.heroHeadline}{" "}
              <span className="text-[#52B7FF]">{data.heroEmphasis}</span>
            </h1>
            <p className="mt-6 max-w-[36rem] text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              {data.heroDescription}
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#233DFF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_9px_22px_rgba(35,61,255,0.25)] transition duration-300 hover:bg-[#1D35DD] hover:shadow-[0_12px_26px_rgba(35,61,255,0.35)]"
            >
              {data.ctaText} <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Interactive GSAP CapabilitySections Component */}
      <CapabilitySections
        overviewEyebrow={data.overviewEyebrow}
        overviewTitle={data.overviewTitle}
        overviewDescription={data.overviewDescription}
        servicesTitle={data.servicesTitle}
        servicesEyebrow={data.servicesEyebrow}
        panels={data.panels}
        iconType={iconType}
      />

      {/* 3. Delivery Chapters (e.g. Making automation work for your business) */}
      {remainingHtml && (
        <div
          dangerouslySetInnerHTML={{ __html: remainingHtml }}
          suppressHydrationWarning
        />
      )}
      <CapabilityDeliveryInteractivity />
      <VideoAutoplayFix />
    </main>
  );
}

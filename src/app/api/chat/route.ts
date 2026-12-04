import { NextResponse } from "next/server";

export interface ChatActionLink {
  label: string;
  href: string;
}

export interface ChatResponsePayload {
  reply: string;
  links?: ChatActionLink[];
  suggestions?: string[];
}

interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM_PROMPT = `You are the official AI Assistant for VisualSoft Global (founded 1997, 28+ years of engineering leadership).
Be concise, warm, executive, and accurate. Always answer in the user's language (English or Arabic).
Key facts about VisualSoft Global:
- Office Address: House # 305, 2 Street Number 19, Westridge 1, Rawalpindi, 46000
- Phone: +92 327 6489 742 | WhatsApp: +92 309 8915950 | Email: info@visualsoftglobal.com
- Scale: 15+ countries served, 24/7 global operations, 600K+ users across 60,000+ facilities.
- Flagship Product: Omnia Intelligent Suite (/products/omnia-intelligent-suite) — Smart Parking (-43% search time), AI Video Surveillance (85% false alarm suppression), High-Speed ANPR (98.4%+ accuracy, <200ms edge inference), Incident Command (<1.2s response), Hybrid Edge + Cloud.
- Capabilities: Custom Software Development, AI Agent Development & Automation, Embedded System Design, Cloud Engineering, Cybersecurity (Zero-Trust), Data & Analytics, Design Systems, Digital Growth Marketing, Managed IT Services, and Digital Department as a Service (DDaaS /ddaas).
- Industries: Technology, Retail & E-commerce, FinTech (UAE & ASEAN E-Invoicing, AccessPay, payment engines), Transportation (Highway ETC, Smart Parking, ANPR), Surveillance (Safe City 2,400+ edge nodes, GIS, AFIS), Education, Manufacturing (Machine Vision QA, Embedded IoT), Supply Chain (Omnichannel inventory sync, reverse logistics).
- Trusted Clients: AccessPay, eWanted, Zong 4G, ARY News, PTCL | Ufone, Geo, Softech 360, SCO, Looop Loyalty Card Platform, Safe City Authority.`;

function isArabicText(text: string, lang?: string): boolean {
  return lang === "ar" || /[\u0600-\u06FF]/.test(text);
}

function getKnowledgeBaseReply(rawMessage: string, lang?: string): ChatResponsePayload {
  const msg = rawMessage.toLowerCase().trim();
  const ar = isArabicText(rawMessage, lang);

  // Greeting
  if (/^(hi|hello|hey|salam|assalam|good morning|good afternoon|good evening|مرحبا|السلام عليكم|أهلا|هلا)\b/.test(msg)) {
    return ar
      ? {
          reply:
            "أهلاً بك في **VisualSoft Global**! يمكنني مساعدتك في التعرف على خدماتنا البرمجية، ومنصة **Omnia Intelligent Suite**، والقطاعات التي نخدمها، أو حجز استشارة فنية مع فريقنا.",
          links: [
            { label: "منصة Omnia الذكية", href: "/products/omnia-intelligent-suite" },
            { label: "تواصل معنا", href: "/contact" },
          ],
          suggestions: [
            "ما هي منصة Omnia؟",
            "ما هي خدمات VisualSoft؟",
            "عنوان المكتب والتواصل",
          ],
        }
      : {
          reply:
            "Hello! Welcome to **VisualSoft Global**. I can help you explore our **Omnia Intelligent Suite**, software & AI capabilities, industry solutions, case studies, or connect you with our engineering team. What would you like to know?",
          links: [
            { label: "Explore Omnia Suite", href: "/products/omnia-intelligent-suite" },
            { label: "Talk To Us", href: "/contact" },
          ],
          suggestions: [
            "Tell me about Omnia Suite",
            "What services do you offer?",
            "Office location & contact",
            "Request a project quote",
          ],
        };
  }

  // Omnia Intelligent Suite / Parking / ANPR
  if (/omnia|parking|anpr|barrier|license plate|plate|toll|مواقف|أومنيا|لوحات/.test(msg)) {
    return ar
      ? {
          reply:
            "**Omnia Intelligent Suite** هي منصتنا الرائدة للذكاء الاصطناعي التي تجمع بين:\n• **إدارة المواقف الذكية:** تقليل وقت البحث عن موقف بنسبة 43% مع إرشاد رقمي فوري.\n• **المراقبة بالفيديو بالذكاء الاصطناعي:** تقليل الإنذارات الكاذبة بنسبة 85%.\n• **التعرف السريع على لوحات المركبات (ANPR):** دقة تتجاوز 98.4% واستجابة أقل من 1.2 ثانية حتى عند انقطاع الإنترنت عبر أجهزة Edge.\n• جاهزة للنشر خلال 3 إلى 6 أسابيع للمولات والأبراج والمستشفيات والمدن الذكية.",
          links: [
            { label: "استكشف Omnia Suite", href: "/products/omnia-intelligent-suite" },
            { label: "احجز عرضاً تجريبياً", href: "/contact" },
          ],
          suggestions: ["كيف يتم التسعير أو الجدول الزمني؟", "تواصل مع الفريق الهندسي"],
        }
      : {
          reply:
            "**Omnia Intelligent Suite** is our flagship enterprise AI platform unifying:\n• **Smart Parking Management:** Cuts vehicle search time by 43% with ultrasonic bay sensing & digital guidance.\n• **AI Video Surveillance:** 85% false-alarm suppression over existing ONVIF/RTSP cameras.\n• **High-Speed ANPR:** 98.4%+ plate recognition accuracy with autonomous offline edge nodes and <1.2s incident response.\n• Typical multi-tenant deployment takes **3–6 weeks**.",
          links: [
            { label: "Explore Omnia Suite", href: "/products/omnia-intelligent-suite" },
            { label: "Book an Omnia Demo", href: "/contact" },
          ],
          suggestions: ["Which industries use Omnia?", "Office location & contact", "Request a project quote"],
        };
  }

  // Contact / Address / Location / Phone / Email / WhatsApp
  if (/address|location|office|map|rawalpindi|phone|call|email|contact|whatsapp|موقع|عنوان|هاتف|تواصل|راولبندي|واتساب/.test(msg)) {
    return ar
      ? {
          reply:
            "يسعدنا التواصل معك مباشرة:\n• **العنوان:** House # 305, 2 Street Number 19, Westridge 1, Rawalpindi, 46000\n• **واتساب:** `+92 309 8915950`\n• **الهاتف:** `+92 327 6489 742`\n• **البريد الإلكتروني:** `info@visualsoftglobal.com`\nيمكنك أيضاً مراسلتنا عبر واتساب مباشرة أو إرسال استفسارك عبر صفحة التواصل.",
          links: [
            { label: "محادثة واتساب", href: "https://wa.me/923098915950" },
            { label: "صفحة التواصل والخريطة", href: "/contact#office-location-map" },
            { label: "أرسل استفسارك", href: "/contact" },
          ],
          suggestions: ["ما هي خدمات VisualSoft؟", "ما هي منصة Omnia؟"],
        }
      : {
          reply:
            "You can reach **VisualSoft Global** directly:\n• **Office Address:** House # 305, 2 Street Number 19, Westridge 1, Rawalpindi, 46000\n• **WhatsApp:** +92 309 8915950\n• **Phone:** +92 327 6489 742\n• **Email:** info@visualsoftglobal.com\nYou can chat with us on WhatsApp or submit a project inquiry on the Contact page.",
          links: [
            { label: "Chat on WhatsApp", href: "https://wa.me/923098915950" },
            { label: "Open Contact & Map", href: "/contact#office-location-map" },
            { label: "Start a Conversation", href: "/contact" },
          ],
          suggestions: ["Tell me about Omnia Suite", "What services do you offer?"],
        };
  }

  // Services / Capabilities / DDaaS
  if (/service|capabilit|ddaas|software|cloud|cyber|security|embedded|ai agent|marketing|analytics|design|خدمات|تطوير|سحابة|أمن|ذكاء/.test(msg)) {
    return ar
      ? {
          reply:
            "تقدم **VisualSoft Global** قدرات تقنية متكاملة تشمل:\n• تطوير البرمجيات المخصصة ومنصات SaaS\n• تطوير وكلاء الذكاء الاصطناعي والأتمتة\n• تصميم الأنظمة المدمجة (Embedded Systems & IoT)\n• الهندسة السحابية و DevOps والأمن السيبراني (Zero-Trust)\n• البيانات والتحليلات، وتصميم الأنظمة الرقمية، ونموذج **DDaaS** (قسم رقمي متكامل كخدمة).",
          links: [
            { label: "تطوير البرمجيات", href: "/capabilities/software-development" },
            { label: "الذكاء الاصطناعي والأتمتة", href: "/capabilities/ai-automation" },
            { label: "خدمة DDaaS", href: "/ddaas" },
          ],
          suggestions: ["ما القطاعات التي تخدمونها؟", "ما هي منصة Omnia؟", "طلب عرض سعر"],
        }
      : {
          reply:
            "**VisualSoft Global** brings together end-to-end engineering capabilities:\n• **Custom Software & Multi-Tenant SaaS**\n• **AI Agents, Automation & Computer Vision**\n• **Embedded Systems & Industrial IoT**\n• **Cloud Engineering, Cybersecurity (Zero-Trust) & Managed IT**\n• **Data Analytics, Product Design & DDaaS** (Digital Department as a Service).",
          links: [
            { label: "Software Development", href: "/capabilities/software-development" },
            { label: "AI & Automation", href: "/capabilities/ai-automation" },
            { label: "Explore DDaaS", href: "/ddaas" },
          ],
          suggestions: ["Which industries do you serve?", "Show case studies", "Request a project quote"],
        };
  }

  // FinTech / E-invoicing / Banking
  if (/fintech|payment|bank|invoice|e-invoic|tax|uae|ledger|accesspay|مدفوعات|بنوك|فوترة|مالية/.test(msg)) {
    return ar
      ? {
          reply:
            "في قطاع **FinTech**، نبني محركات معالجة مدفوعات عالية الأداء، ومنصات الامتثال للفوترة الإلكترونية (UAE & ASEAN E-Invoicing) بنسبة التزام 100% ومطابقة أسرع بمقدار 3.2 مرة، مع أمن سيبراني بمستوى البنوك.",
          links: [
            { label: "حلول FinTech", href: "/industries/fintech" },
            { label: "دراسة حالة الفوترة الإلكترونية", href: "/case-studies/e-invoicing-readiness-platform" },
          ],
          suggestions: ["تواصل مع مهندسي FinTech", "ما هي منصة Omnia؟"],
        }
      : {
          reply:
            "In **FinTech**, VisualSoft engineers fault-tolerant payment processing engines, secure digital ledgers, and AI-powered **UAE & ASEAN E-Invoicing** readiness platforms (100% mandate compliance, 3.2× faster reconciliation)—trusted by clients including AccessPay and Softech 360.",
          links: [
            { label: "Explore FinTech", href: "/industries/fintech" },
            { label: "UAE E-Invoicing Case Study", href: "/case-studies/e-invoicing-readiness-platform" },
          ],
          suggestions: ["Request a project quote", "Explore other industries"],
        };
  }

  // Surveillance / Safe City / Biometrics / AFIS
  if (/surveillance|safe city|camera|cctv|afis|biometric|gis|مراقبة|كاميرات|أمن|مدن ذكية/.test(msg)) {
    return ar
      ? {
          reply:
            "نطور شبكات **المدن الآمنة والمراقبة الذكية** التي تربط أكثر من 2,400 عقدة طرفية مع خرائط GIS الفورية، وأنظمة البصمات الآلية (AFIS)، وتحليلات الفيديو بالذكاء الاصطناعي بزمن استجابة أقل من 1.2 ثانية.",
          links: [
            { label: "قطاع المراقبة الذكية", href: "/industries/surveillance" },
            { label: "دراسة حالة الأمن الحضري", href: "/case-studies/urban-security-intelligence-system" },
          ],
          suggestions: ["ما هي منصة Omnia؟", "تواصل معنا"],
        }
      : {
          reply:
            "VisualSoft builds metropolitan **Safe City & Surveillance** platforms connecting 2,400+ edge nodes with real-time GIS crime mapping, automated criminal AFIS biometrics, and Omnia edge AI video analytics (<1.2s alert verification).",
          links: [
            { label: "Explore Surveillance", href: "/industries/surveillance" },
            { label: "Urban Security Case Study", href: "/case-studies/urban-security-intelligence-system" },
          ],
          suggestions: ["Tell me about Omnia Suite", "Book a technical consultation"],
        };
  }

  // Industries overview
  if (/industr|sector|retail|ecommerce|e-commerce|transport|education|manufactur|supply chain|قطاعات|تجزئة|نقل|تعليم|تصنيع|سلاسل/.test(msg)) {
    return ar
      ? {
          reply:
            "نخدم 8 قطاعات رئيسية بحلول هندسية متخصصة:\n**التكنولوجيا، التجزئة والتجارة الإلكترونية، التكنولوجيا المالية (FinTech)، النقل، المراقبة الذكية، التعليم، التصنيع، وسلاسل الإمداد.**\nأخبرني بأي قطاع تهتم به لأعرض لك مشاريعنا ذات الصلة!",
          links: [
            { label: "التكنولوجيا", href: "/industries/technology" },
            { label: "التكنولوجيا المالية", href: "/industries/fintech" },
            { label: "المراقبة الذكية", href: "/industries/surveillance" },
            { label: "النقل الذكي", href: "/industries/transportation" },
          ],
          suggestions: ["دراسات الحالة", "ما هي منصة Omnia؟"],
        }
      : {
          reply:
            "We deliver specialized engineering across **8 core industries**: Technology, Retail & E-commerce, FinTech, Transportation, Surveillance, Education, Manufacturing, and Supply Chain.",
          links: [
            { label: "Technology", href: "/industries/technology" },
            { label: "Retail & E-commerce", href: "/industries/retail-e-commerce" },
            { label: "FinTech", href: "/industries/fintech" },
            { label: "Manufacturing", href: "/industries/manufacturing" },
          ],
          suggestions: ["Show case studies", "Tell me about Omnia Suite", "Request a project quote"],
        };
  }

  // Case studies / Clients / About / History
  if (/case stud|portfolio|client|about|who we are|history|1997|experience|مشاريع|عملاء|عن الشركة|من نحن|خبرة/.test(msg)) {
    return ar
      ? {
          reply:
            "تتمتع **VisualSoft Global** بأكثر من **28 عاماً من الريادة الهندسية منذ عام 1997**، نخدم خلالها أكثر من 15 دولة و600 ألف مستخدم عبر 60,000 منشأة.\nيثق بنا رواد الصناعة بما في ذلك AccessPay و PTCL | Ufone و Zong 4G و ARY News و Geo و SCO و Softech 360 و Looop.",
          links: [
            { label: "من نحن", href: "/who-we-are" },
            { label: "دراسات الحالة", href: "/case-studies" },
          ],
          suggestions: ["ما هي خدمات VisualSoft؟", "تواصل معنا"],
        }
      : {
          reply:
            "Founded in **1997**, **VisualSoft Global** brings 28+ years of engineering leadership across 15+ countries and 600K+ users. We are trusted by leaders including AccessPay, eWanted, Zong 4G, ARY News, PTCL | Ufone, Geo, Softech 360, SCO, and Looop.",
          links: [
            { label: "Who We Are", href: "/who-we-are" },
            { label: "View Case Studies", href: "/case-studies" },
          ],
          suggestions: ["What services do you offer?", "Tell me about Omnia Suite"],
        };
  }

  // Pricing / Quote / Demo / Consultation
  if (/price|pricing|cost|quote|budget|demo|consult|timeline|project|hire|سعر|تكلفة|عرض|استشارة|مشروع/.test(msg)) {
    return ar
      ? {
          reply:
            "نقدم نماذج تعاقد مرنة تشمل **المشاريع محددة النطاق، والفرق الهندسية المخصصة، ونموذج DDaaS**. سيقوم مهندس الحلول لدينا بمراجعة متطلباتك والرد عليك خلال يوم عمل واحد بخطة واضحة وجدول زمني مبدئي.",
          links: [
            { label: "اطلب عرض سعر أو استشارة", href: "/contact" },
            { label: "تعرف على DDaaS", href: "/ddaas" },
          ],
          suggestions: ["عنوان المكتب والتواصل", "ما هي منصة Omnia؟"],
        }
      : {
          reply:
            "We offer flexible engagement models—**project-based delivery, dedicated engineering squads, and DDaaS**—tailored to your scope and timeline. Share a few details on our Contact page and a senior solutions architect will respond within **1 business day**.",
          links: [
            { label: "Request a Quote / Demo", href: "/contact" },
            { label: "Explore DDaaS", href: "/ddaas" },
          ],
          suggestions: ["Office location & contact", "Tell me about Omnia Suite"],
        };
  }

  // Careers / Jobs
  if (/career|job|hiring|work with|intern|apply|وظائف|توظيف|عمل/.test(msg)) {
    return ar
      ? {
          reply:
            "نبحث دائماً عن المهندسين والمصممين المبدعين للانضمام إلى فريق **VisualSoft Global**! يمكنك استعراض الفرص المتاحة والتقديم مباشرة عبر صفحة الوظائف.",
          links: [{ label: "استكشف الوظائف", href: "/careers" }],
          suggestions: ["من نحن", "عنوان المكتب والتواصل"],
        }
      : {
          reply:
            "We are always excited to meet talented engineers, architects, and designers! You can browse open roles and apply directly through our Careers portal.",
          links: [{ label: "Explore Open Roles", href: "/careers" }],
          suggestions: ["Who we are", "Office location & contact"],
        };
  }

  // Helpful fallback
  return ar
    ? {
        reply:
          "شكراً لسؤالك! يمكنني تزويدك بتفاصيل حول **خدمات تطوير البرمجيات والذكاء الاصطناعي**، أو منصة **Omnia Intelligent Suite**، أو **القطاعات ودراسات الحالة**، أو توصيلك مباشرة بفريقنا الهندسي لمناقشة مشروعك.",
        links: [
          { label: "تواصل مع فريقنا", href: "/contact" },
          { label: "استكشف Omnia Suite", href: "/products/omnia-intelligent-suite" },
          { label: "دراسات الحالة", href: "/case-studies" },
        ],
        suggestions: ["ما هي منصة Omnia؟", "ما هي خدمات VisualSoft؟", "عنوان المكتب والتواصل"],
      }
    : {
        reply:
          "Thanks for reaching out! I can help with details on **VisualSoft Global's software, AI & cloud capabilities**, our **Omnia Intelligent Suite**, **industry solutions & case studies**, or connect you directly with our solutions architects.",
        links: [
          { label: "Talk To Our Team", href: "/contact" },
          { label: "Explore Omnia Suite", href: "/products/omnia-intelligent-suite" },
          { label: "View Case Studies", href: "/case-studies" },
        ],
        suggestions: [
          "Tell me about Omnia Suite",
          "What services do you offer?",
          "Office location & contact",
        ],
      };
}

async function tryExternalLLM(
  messages: ChatMessageInput[],
  lang?: string
): Promise<string | null> {
  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: process.env.OPENAI_CHAT_MODEL || "gpt-4o-mini",
          temperature: 0.4,
          max_tokens: 350,
          messages: [
            {
              role: "system",
              content:
                SYSTEM_PROMPT +
                (lang === "ar" ? "\nRespond concisely in Arabic." : ""),
            },
            ...messages.slice(-8),
          ],
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const text = data.choices?.[0]?.message?.content?.trim();
        if (text) return text;
      }
    } catch {
      // Fall back cleanly to built-in VisualSoft knowledge engine
    }
  }
  return null;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      message?: string;
      history?: ChatMessageInput[];
      lang?: string;
    };

    const userMessage = (body.message || "").trim();
    if (!userMessage) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    const history: ChatMessageInput[] = Array.isArray(body.history)
      ? body.history.slice(-8)
      : [];

    const kb = getKnowledgeBaseReply(userMessage, body.lang);
    const llmReply = await tryExternalLLM(
      [...history, { role: "user", content: userMessage }],
      body.lang
    );

    return NextResponse.json({
      reply: llmReply || kb.reply,
      links: kb.links || [],
      suggestions: kb.suggestions || [],
    } satisfies ChatResponsePayload);
  } catch {
    return NextResponse.json(
      {
        reply:
          "Sorry, I ran into a temporary issue. You can reach our team directly at info@visualsoftglobal.com or +92 327 6489 742.",
        links: [{ label: "Open Contact Page", href: "/contact" }],
      } satisfies ChatResponsePayload,
      { status: 200 }
    );
  }
}

"use client";

import { useState } from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import {
  ArrowRight,
  FileText,
  Mail,
  CheckCircle2,
  Database,
  Server,
  Cpu,
  Layers,
  Sparkles,
  Copy,
  Check,
} from "lucide-react";

export default function Hero() {
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const sampleRouteCode = `// api/orders/checkout.ts
export async function POST(req: Request) {
  const { cart, customerId } = await req.json();
  const session = await db.startTransaction();
  
  // Idempotent order processing with inventory lock
  const order = await orderService.create({
    customerId,
    items: cart.items,
    pricingTier: calculateDiscounts(cart)
  });
  
  await telemetry.track("order_created", { orderId: order.id });
  return Response.json({ success: true, orderId: order.id });
}`;

  const copyCode = () => {
    navigator.clipboard.writeText(sampleRouteCode);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <section id="hero" className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 bg-[#f8f9fb]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Headline, Paragraph, CTAs & Technical Line */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Availability Indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#e4e7ec] shadow-xs mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-[#344054]">
                {PERSONAL_INFO.availability}
              </span>
            </div>

            {/* Eyebrow Label */}
            <span className="text-base sm:text-lg font-bold text-[#356df3] tracking-normal mb-3 inline-block">
              {PERSONAL_INFO.eyebrow}
            </span>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-[#101828] tracking-tight leading-[1.15]">
              {PERSONAL_INFO.headline}
            </h1>

            {/* Supporting Paragraph */}
            <p className="mt-5 text-base sm:text-lg text-[#475467] leading-relaxed max-w-xl">
              {PERSONAL_INFO.summary}
            </p>

            {/* Compact Technical Identity Line */}
            <div className="mt-6 pt-5 border-t border-[#e4e7ec] w-full max-w-xl">
              <p className="text-xs font-mono font-medium text-[#667085] tracking-wide">
                {PERSONAL_INFO.technicalIdentity}
              </p>
            </div>

            {/* Three Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="btn-editorial-primary inline-flex items-center gap-2 text-sm"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="btn-editorial-secondary inline-flex items-center gap-2 text-sm"
              >
                <FileText className="h-4 w-4 text-[#475467]" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="btn-editorial-ghost inline-flex items-center gap-2 text-sm"
              >
                <Mail className="h-4 w-4 text-[#475467]" />
                <span>Let&apos;s Connect</span>
              </a>
            </div>
          </div>

          {/* Right Column: Designed Engineering Workspace Visual Composition */}
          <div className="lg:col-span-5 w-full">
            <div className="relative">
              {/* Main Technical Architecture Card */}
              <div className="editorial-card p-5 sm:p-6 bg-white border border-[#e4e7ec] shadow-sm">
                {/* Header bar */}
                <div className="flex items-center justify-between pb-4 border-b border-[#f2f4f7]">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#f04438]/80"></span>
                      <span className="h-2.5 w-2.5 rounded-full bg-[#f79009]/80"></span>
                      <span className="h-2.5 w-2.5 rounded-full bg-[#12b76a]/80"></span>
                    </div>
                    <span className="text-xs font-mono text-[#667085] ml-1">
                      src/architecture/service.ts
                    </span>
                  </div>

                  <button
                    onClick={copyCode}
                    className="flex items-center gap-1 text-[11px] font-mono text-[#667085] hover:text-[#101828] transition-colors"
                    title="Copy snippet"
                  >
                    {copiedSnippet ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        <span className="text-emerald-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Architecture Pipeline Schematic */}
                <div className="my-4 p-3 rounded-lg bg-[#f8f9fb] border border-[#e4e7ec]">
                  <div className="text-[11px] font-mono text-[#667085] font-semibold mb-2">
                    System Architecture Flow
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono">
                    <div className="p-2 rounded bg-white border border-[#e4e7ec] flex flex-col items-center gap-1 shadow-2xs">
                      <Layers className="h-3.5 w-3.5 text-[#356df3]" />
                      <span className="font-semibold text-[#101828]">Next.js</span>
                      <span className="text-[9px] text-[#667085]">UI / SSR</span>
                    </div>
                    <div className="p-2 rounded bg-white border border-[#e4e7ec] flex flex-col items-center gap-1 shadow-2xs">
                      <Server className="h-3.5 w-3.5 text-[#12b76a]" />
                      <span className="font-semibold text-[#101828]">Node / Express</span>
                      <span className="text-[9px] text-[#667085]">REST API</span>
                    </div>
                    <div className="p-2 rounded bg-white border border-[#e4e7ec] flex flex-col items-center gap-1 shadow-2xs">
                      <Database className="h-3.5 w-3.5 text-[#7a5af8]" />
                      <span className="font-semibold text-[#101828]">MongoDB / SQL</span>
                      <span className="text-[9px] text-[#667085]">Indexed DB</span>
                    </div>
                  </div>
                </div>

                {/* Actual Clean Code Preview */}
                <div className="p-3 rounded-lg bg-[#101828] text-slate-200 font-mono text-xs leading-relaxed overflow-x-auto">
                  <pre className="text-[11px] leading-relaxed">
                    <code>{sampleRouteCode}</code>
                  </pre>
                </div>

                {/* Engineering Metrics Footer */}
                <div className="mt-4 pt-3 border-t border-[#f2f4f7] flex items-center justify-between text-xs text-[#667085]">
                  <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Type-Safe Production Spec</span>
                  </div>
                  <span className="font-mono text-[11px]">P95 Latency &lt; 42ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


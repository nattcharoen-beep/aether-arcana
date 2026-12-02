"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Loader2,
  QrCode,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSession, type PlanId } from "@/lib/session";

function IllustrativeQrSvg({ ariaLabel }: { ariaLabel: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className="w-44 h-44 mx-auto border border-[#f7dcb8]/25 bg-[#021322] p-2"
      role="img"
      aria-label={ariaLabel}
    >
      {/* Background */}
      <rect x="0" y="0" width="200" height="200" fill="#021322" />

      {/* Three Finder Patterns */}
      {/* Top-Left */}
      <rect x="14" y="14" width="46" height="46" fill="none" stroke="#f7dcb8" strokeWidth="5" />
      <rect x="26" y="26" width="22" height="22" fill="#f7dcb8" />
      {/* Top-Right */}
      <rect x="140" y="14" width="46" height="46" fill="none" stroke="#f7dcb8" strokeWidth="5" />
      <rect x="152" y="26" width="22" height="22" fill="#f7dcb8" />
      {/* Bottom-Left */}
      <rect x="14" y="140" width="46" height="46" fill="none" stroke="#f7dcb8" strokeWidth="5" />
      <rect x="26" y="152" width="22" height="22" fill="#f7dcb8" />

      {/* Geometric Matrix Modules */}
      <rect x="74" y="14" width="10" height="10" fill="#f7dcb8" />
      <rect x="94" y="14" width="12" height="10" fill="#c4cad2" />
      <rect x="116" y="14" width="10" height="10" fill="#f7dcb8" />
      <rect x="74" y="34" width="10" height="14" fill="#c4cad2" />
      <rect x="104" y="34" width="12" height="12" fill="#f7dcb8" />
      <rect x="122" y="48" width="10" height="10" fill="#c4cad2" />

      <rect x="14" y="74" width="12" height="10" fill="#f7dcb8" />
      <rect x="38" y="74" width="10" height="12" fill="#c4cad2" />
      <rect x="14" y="96" width="10" height="14" fill="#c4cad2" />
      <rect x="36" y="102" width="14" height="10" fill="#f7dcb8" />
      <rect x="14" y="120" width="16" height="10" fill="#f7dcb8" />

      <rect x="174" y="74" width="12" height="12" fill="#f7dcb8" />
      <rect x="150" y="84" width="12" height="10" fill="#c4cad2" />
      <rect x="174" y="104" width="12" height="14" fill="#c4cad2" />
      <rect x="144" y="120" width="14" height="10" fill="#f7dcb8" />

      {/* Central Aether Astrolabe Emblem */}
      <rect
        x="72"
        y="72"
        width="56"
        height="56"
        fill="#061b2c"
        stroke="#dc4e41"
        strokeWidth="2"
      />
      <polygon
        points="100,80 116,100 100,120 84,100"
        fill="none"
        stroke="#f7dcb8"
        strokeWidth="2"
      />
      <circle cx="100" cy="100" r="5" fill="#dc4e41" />

      {/* Bottom-Right Modules */}
      <rect x="74" y="142" width="12" height="10" fill="#f7dcb8" />
      <rect x="98" y="142" width="14" height="12" fill="#c4cad2" />
      <rect x="126" y="142" width="12" height="10" fill="#f7dcb8" />
      <rect x="148" y="142" width="16" height="16" fill="none" stroke="#f7dcb8" strokeWidth="4" />
      <rect x="74" y="168" width="14" height="14" fill="#c4cad2" />
      <rect x="104" y="168" width="12" height="14" fill="#f7dcb8" />
      <rect x="130" y="168" width="14" height="14" fill="#dc4e41" />
      <rect x="166" y="168" width="18" height="14" fill="#f7dcb8" />
    </svg>
  );
}

function CheckoutInner() {
  const searchParams = useSearchParams();
  const { dict } = useI18n();
  const { activatePlan } = useSession();

  const queryPlan = searchParams.get("plan");
  const matchedFromQuery = dict.pricing.plans.find((p) => p.id === queryPlan);
  const defaultPlan =
    dict.pricing.plans.find((p) => p.id === "monthly-orbit") ?? dict.pricing.plans[0];

  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    matchedFromQuery ? matchedFromQuery.id : defaultPlan.id
  );
  const [paymentTab, setPaymentTab] = useState<"promptpay" | "card">("promptpay");
  const [cardHolder, setCardHolder] = useState("Astral Seeker");
  const [cardNumber, setCardNumber] = useState("4242 4242 4242 4242");
  const [cardExpiry, setCardExpiry] = useState("12/28");
  const [cardCvc, setCardCvc] = useState("000");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isActivated, setIsActivated] = useState(false);

  const matchedPlanId = matchedFromQuery?.id;
  useEffect(() => {
    if (matchedPlanId) {
      setSelectedPlanId(matchedPlanId);
    }
  }, [matchedPlanId]);

  const selectedPlan =
    dict.pricing.plans.find((p) => p.id === selectedPlanId) ?? defaultPlan;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (isProcessing) return;
    setIsProcessing(true);
    window.setTimeout(() => {
      activatePlan(selectedPlan.id as PlanId);
      setIsProcessing(false);
      setIsActivated(true);
    }, 400);
  };

  if (isActivated) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card-ember-surface p-8 sm:p-12 text-center border border-[#dc4e41]/60">
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-[#b83226] border border-[#dc4e41] flex items-center justify-center mb-6">
              <Check className="w-4 h-4 text-white" aria-hidden="true" />
            </div>

            <span className="text-[11px] uppercase tracking-[0.2em] text-[#f5b8a8] mb-3">
              {selectedPlan.name} • {selectedPlan.badge}
            </span>

            <h1 className="font-display text-3xl sm:text-4xl font-normal text-[#f7dcb8] mb-4">
              {dict.checkout.successTitle}
            </h1>

            <p className="text-sm sm:text-base text-[#c4cad2] leading-relaxed max-w-lg mb-8">
              {dict.checkout.successDesc.replace(
                "{capacity}",
                selectedPlan.id === "single-question" || selectedPlan.charLimit.includes("1,500")
                  ? "1,500"
                  : "3,000"
              )}
            </p>

            <div className="w-full max-w-md border border-[#f7dcb8]/15 bg-[#021322]/75 px-5 py-4 mb-8 flex items-center justify-between text-sm rounded-none">
              <span className="text-[#c4cad2]">{dict.checkout.selectedPlanLabel}</span>
              <span className="font-medium text-[#f7dcb8]">
                {selectedPlan.name} ({selectedPlan.charLimit})
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <Link
                href="/reading/"
                className="button-brand-glow w-full sm:w-auto px-7 py-3.5 text-sm font-medium tracking-[0.06em] inline-flex items-center justify-center gap-2 rounded-none"
              >
                <span>{dict.checkout.goReadingButton}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/profile/"
                className="w-full sm:w-auto px-7 py-3.5 text-sm font-medium tracking-[0.06em] inline-flex items-center justify-center gap-2 rounded-none border border-[#f7dcb8]/25 bg-[#021322]/75 text-[#f7dcb8] hover:border-[#f7dcb8]/50 transition-colors"
              >
                <span>{dict.checkout.goProfileButton}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <header className="mb-8">
        <div className="mb-4">
          <Link
            href="/pricing/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#c4cad2] hover:text-[#f7dcb8] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{dict.checkout.changePlan}</span>
          </Link>
        </div>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#f5b8a8] mb-2">
          {dict.checkout.kicker}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-normal text-[#f7dcb8] leading-[1.1] mb-3">
          {dict.checkout.title}
        </h1>
        <p className="text-sm sm:text-base text-[#c4cad2] max-w-2xl leading-relaxed">
          {dict.checkout.subtitle}
        </p>
      </header>

      {/* Transparency Demo Notice */}
      <div className="mb-8 border border-[#f7dcb8]/15 border-l-2 border-l-[#dc4e41] bg-[#0b2033]/85 px-5 py-4 flex items-start gap-3.5 rounded-none">
        <ShieldAlert
          className="w-5 h-5 text-[#dc4e41] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-sm text-[#f7dcb8]/90 leading-relaxed">
          {dict.checkout.demoNotice}
        </p>
      </div>

      {/* Quick Plan Switcher */}
      <div className="mb-8 border border-[#f7dcb8]/12 bg-[#061b2c]/80 p-4 rounded-none">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#f5b8a8]">
            {dict.checkout.selectedPlanLabel}
          </span>
          <Link
            href="/pricing/"
            className="text-xs text-[#c4cad2] hover:text-[#f7dcb8] underline underline-offset-4"
          >
            {dict.checkout.changePlan}
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {dict.pricing.plans.map((p) => {
            const active = p.id === selectedPlan.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPlanId(p.id)}
                className={`text-left px-3 py-2.5 border transition-colors rounded-none cursor-pointer ${
                  active
                    ? "bg-[#b83226]/25 border-[#dc4e41] text-[#f7dcb8]"
                    : "bg-[#021322]/70 border-[#f7dcb8]/12 text-[#c4cad2] hover:border-[#f7dcb8]/30"
                }`}
              >
                <div className="text-xs font-medium truncate">{p.name}</div>
                <div className="text-[11px] text-[#f5b8a8] mt-0.5">฿{p.priceThb}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Two-Column Checkout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Simulated Payment Methods */}
        <form
          onSubmit={handleConfirm}
          className="lg:col-span-7 auth-card-panel p-6 sm:p-8"
        >
          <h2 className="font-display text-2xl text-[#f7dcb8] mb-5">
            {dict.checkout.paymentTitle}
          </h2>

          {/* Payment Method Tabs */}
          <div className="grid grid-cols-2 gap-2 mb-6" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={paymentTab === "promptpay"}
              onClick={() => setPaymentTab("promptpay")}
              className={`py-3 px-4 text-xs sm:text-sm font-medium tracking-[0.04em] inline-flex items-center justify-center gap-2 border rounded-none transition-colors cursor-pointer ${
                paymentTab === "promptpay"
                  ? "bg-[#b83226] text-white border-[#dc4e41]"
                  : "bg-[#021322]/70 text-[#c4cad2] border-[#f7dcb8]/15 hover:border-[#f7dcb8]/35"
              }`}
            >
              <QrCode className="w-4 h-4" aria-hidden="true" />
              <span>{dict.checkout.tabPromptPay}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={paymentTab === "card"}
              onClick={() => setPaymentTab("card")}
              className={`py-3 px-4 text-xs sm:text-sm font-medium tracking-[0.04em] inline-flex items-center justify-center gap-2 border rounded-none transition-colors cursor-pointer ${
                paymentTab === "card"
                  ? "bg-[#b83226] text-white border-[#dc4e41]"
                  : "bg-[#021322]/70 text-[#c4cad2] border-[#f7dcb8]/15 hover:border-[#f7dcb8]/35"
              }`}
            >
              <CreditCard className="w-4 h-4" aria-hidden="true" />
              <span>{dict.checkout.tabCard}</span>
            </button>
          </div>

          {paymentTab === "promptpay" ? (
            <div className="border border-[#f7dcb8]/12 bg-[#021322]/65 p-6 text-center rounded-none">
              <p className="text-sm font-medium text-[#f7dcb8] mb-4">
                {dict.checkout.promptpayTitle}
              </p>

              <IllustrativeQrSvg ariaLabel={dict.checkout.promptpayQrAria} />

              <div className="mt-4 inline-flex items-center gap-2 border border-[#f7dcb8]/15 bg-[#061b2c] px-3.5 py-1.5 text-xs text-[#f5b8a8] rounded-none">
                <span>{dict.checkout.promptpayRef}:</span>
                <code className="font-mono text-[#f7dcb8]">AA-DEMO-2026</code>
              </div>

              <p className="mt-4 text-xs text-[#c4cad2] leading-relaxed max-w-md mx-auto">
                {dict.checkout.promptpayScanNote}
              </p>
            </div>
          ) : (
            <div className="space-y-4 border border-[#f7dcb8]/12 bg-[#021322]/65 p-5 sm:p-6 rounded-none">
              <div>
                <label
                  htmlFor="demo-card-holder"
                  className="block text-xs uppercase tracking-[0.14em] text-[#c4cad2] mb-1.5"
                >
                  {dict.checkout.cardHolderLabel}
                </label>
                <input
                  id="demo-card-holder"
                  type="text"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  className="w-full rounded-none bg-[#061b2c] border border-[#f7dcb8]/20 focus:border-[#dc4e41] focus:outline-none px-4 py-3 text-sm text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="demo-card-number"
                  className="block text-xs uppercase tracking-[0.14em] text-[#c4cad2] mb-1.5"
                >
                  {dict.checkout.cardNumberLabel}
                </label>
                <input
                  id="demo-card-number"
                  type="text"
                  inputMode="numeric"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full rounded-none bg-[#061b2c] border border-[#f7dcb8]/20 focus:border-[#dc4e41] focus:outline-none px-4 py-3 text-sm text-white font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="demo-card-expiry"
                    className="block text-xs uppercase tracking-[0.14em] text-[#c4cad2] mb-1.5"
                  >
                    {dict.checkout.expiryLabel}
                  </label>
                  <input
                    id="demo-card-expiry"
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full rounded-none bg-[#061b2c] border border-[#f7dcb8]/20 focus:border-[#dc4e41] focus:outline-none px-4 py-3 text-sm text-white font-mono"
                  />
                </div>
                <div>
                  <label
                    htmlFor="demo-card-cvc"
                    className="block text-xs uppercase tracking-[0.14em] text-[#c4cad2] mb-1.5"
                  >
                    {dict.checkout.cvcLabel}
                  </label>
                  <input
                    id="demo-card-cvc"
                    type="text"
                    inputMode="numeric"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value)}
                    className="w-full rounded-none bg-[#061b2c] border border-[#f7dcb8]/20 focus:border-[#dc4e41] focus:outline-none px-4 py-3 text-sm text-white font-mono"
                  />
                </div>
              </div>

              <p className="text-xs text-[#c4cad2]/85 leading-relaxed pt-1">
                {dict.checkout.demoCardNote}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={isProcessing}
            className="button-brand-glow w-full py-4 px-6 mt-6 text-sm font-medium tracking-[0.06em] inline-flex items-center justify-center gap-2.5 rounded-none cursor-pointer disabled:opacity-75"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>{dict.checkout.processingLabel}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>{dict.checkout.confirmButton}</span>
              </>
            )}
          </button>
        </form>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 card-ember-surface p-6 sm:p-8">
          <div className="relative z-10">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#f5b8a8] mb-2">
              {dict.checkout.orderSummaryTitle}
            </p>
            <div className="flex items-start justify-between gap-4 border-b border-[#f7dcb8]/12 pb-5 mb-5">
              <div>
                <h2 className="font-display text-2xl text-[#f7dcb8]">
                  {selectedPlan.name}
                </h2>
                <p className="text-xs text-[#c4cad2] mt-1">{selectedPlan.badge}</p>
              </div>
              <div className="text-right">
                <div className="font-display text-3xl text-white">
                  ฿{selectedPlan.priceThb}
                </div>
                <div className="text-[11px] text-[#c4cad2]">
                  {selectedPlan.periodLabel}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs border-b border-[#f7dcb8]/10 pb-4 mb-4">
              <span className="text-[#c4cad2] uppercase tracking-[0.14em]">
                {dict.checkout.promptCapacityLabel}
              </span>
              <span className="text-[#f7dcb8] font-medium">
                {selectedPlan.charLimit}
              </span>
            </div>

            <ul className="space-y-2.5 mb-6">
              {selectedPlan.features.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#c4cad2]"
                >
                  <Check
                    className="w-4 h-4 text-[#dc4e41] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-[#f7dcb8]/15 pt-4 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.12em] text-[#c4cad2]">
                {dict.checkout.summaryTotal}
              </span>
              <span className="font-display text-2xl text-[#f7dcb8]">฿0</span>
            </div>

            <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-[#f5b8a8]/90">
              {dict.checkout.instantUnlockNote}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function CheckoutFallback() {
  const { dict } = useI18n();
  return (
    <div className="max-w-5xl mx-auto py-16 text-center text-sm text-[#c4cad2]">
      {dict.checkout.loadingLabel}
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <Suspense fallback={<CheckoutFallback />}>
        <CheckoutInner />
      </Suspense>
    </div>
  );
}

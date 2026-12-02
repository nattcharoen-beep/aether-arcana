"use client";

import React from "react";
import type { TarotCard, TarotElement, TarotMotif } from "@/data/tarotDeck";
import { getDictionary, useI18n } from "@/lib/i18n";
import type { Locale } from "@/lib/locales/types";

const ELEMENT_STYLES: Record<
  TarotElement,
  { line: string; badge: string; glow: string }
> = {
  fire: {
    line: "bg-[#dc4e41]/70",
    badge: "text-[#f5b8a8] border-[#dc4e41]/40 bg-[#b83226]/15",
    glow: "rgba(220, 78, 65, 0.24)",
  },
  water: {
    line: "bg-[#8ab4d8]/70",
    badge: "text-[#b6d4ec] border-[#8ab4d8]/40 bg-[#8ab4d8]/10",
    glow: "rgba(138, 180, 216, 0.22)",
  },
  air: {
    line: "bg-[#f7dcb8]/70",
    badge: "text-[#f7dcb8] border-[#f7dcb8]/35 bg-[#f7dcb8]/10",
    glow: "rgba(247, 220, 184, 0.18)",
  },
  earth: {
    line: "bg-[#d4a373]/75",
    badge: "text-[#e5c39b] border-[#d4a373]/40 bg-[#d4a373]/10",
    glow: "rgba(212, 163, 115, 0.20)",
  },
  aether: {
    line: "bg-[#c4cad2]/70",
    badge: "text-[#c4cad2] border-[#c4cad2]/35 bg-[#c4cad2]/10",
    glow: "rgba(196, 202, 210, 0.18)",
  },
};

function ArcanaGlyph({ card }: { card: TarotCard }) {
  const strokePrimary = "#f7dcb8";
  const strokeAccent = "#dc4e41";

  switch (card.id) {
    // 0: The Fool — Open horizon compass & leaping zenith spark
    case 0:
      return (
        <g>
          <circle cx="100" cy="100" r="56" stroke={strokePrimary} strokeWidth="0.9" strokeOpacity="0.4" strokeDasharray="3 4" />
          <path d="M40 128 Q100 72 160 128" fill="none" stroke={strokePrimary} strokeWidth="1.2" strokeOpacity="0.7" />
          <polygon points="100,30 112,88 100,100 88,88" fill={strokeAccent} fillOpacity="0.85" />
          <polygon points="100,164 109,112 100,100 91,112" stroke={strokePrimary} strokeWidth="1.15" fill="none" />
          <circle cx="100" cy="100" r="6.5" fill="#061b2c" stroke={strokePrimary} strokeWidth="1.3" />
          <circle cx="138" cy="54" r="3.5" fill={strokeAccent} />
          <circle cx="62" cy="58" r="2.2" fill={strokePrimary} fillOpacity="0.8" />
        </g>
      );

    // I: The Magician — Infinity lemniscate above alchemical wand & four pips
    case 1:
      return (
        <g>
          <circle cx="100" cy="106" r="54" stroke={strokePrimary} strokeWidth="0.75" strokeOpacity="0.28" strokeDasharray="3 4" />
          <path
            d="M100 48 C114 34 134 34 134 48 C134 62 114 62 100 48 C86 34 66 34 66 48 C66 62 86 62 100 48 Z"
            fill="none"
            stroke={strokeAccent}
            strokeWidth="1.4"
          />
          <line x1="100" y1="68" x2="100" y2="164" stroke={strokePrimary} strokeWidth="1.5" />
          <polygon points="100,66 108,80 100,94 92,80" fill={strokePrimary} fillOpacity="0.9" />
          <line x1="72" y1="116" x2="128" y2="116" stroke={strokePrimary} strokeWidth="1" strokeOpacity="0.5" />
          <polygon points="62,116 68,110 74,116 68,122" stroke={strokePrimary} strokeWidth="1" fill="none" />
          <polygon points="126,116 132,110 138,116 132,122" stroke={strokePrimary} strokeWidth="1" fill="none" />
          <circle cx="80" cy="148" r="3.5" stroke={strokeAccent} strokeWidth="1.1" fill="none" />
          <circle cx="120" cy="148" r="3.5" stroke={strokeAccent} strokeWidth="1.1" fill="none" />
        </g>
      );

    // II: The High Priestess — Twin veil pillars flanking crescent moon
    case 2:
      return (
        <g>
          <rect x="44" y="44" width="16" height="112" stroke={strokePrimary} strokeWidth="1.2" fill="none" />
          <rect x="140" y="44" width="16" height="112" stroke={strokePrimary} strokeWidth="1.2" fill="none" />
          <path
            d="M110 56 A38 38 0 1 0 110 140 A28 34 0 1 1 110 56 Z"
            fill="none"
            stroke={strokePrimary}
            strokeWidth="1.4"
          />
          <circle cx="116" cy="98" r="10" stroke={strokeAccent} strokeWidth="1.2" fill="none" />
          <circle cx="116" cy="98" r="3" fill={strokePrimary} />
          <line x1="40" y1="156" x2="160" y2="156" stroke={strokePrimary} strokeWidth="1" strokeOpacity="0.55" />
          <polygon points="100,28 104,36 100,44 96,36" fill={strokeAccent} />
        </g>
      );

    // III: The Empress — Venusian chalice & twelve-star arch
    case 3:
      return (
        <g>
          <circle cx="100" cy="82" r="24" stroke={strokePrimary} strokeWidth="1.35" fill="none" />
          <line x1="100" y1="106" x2="100" y2="160" stroke={strokePrimary} strokeWidth="1.4" />
          <line x1="78" y1="134" x2="122" y2="134" stroke={strokePrimary} strokeWidth="1.35" />
          <path d="M54 68 A52 52 0 0 1 146 68" fill="none" stroke={strokeAccent} strokeWidth="1.1" strokeDasharray="3 3" />
          <circle cx="100" cy="82" r="8" fill={strokeAccent} fillOpacity="0.8" />
          <polygon points="100,26 105,36 100,46 95,36" fill={strokePrimary} />
          <circle cx="66" cy="48" r="2.5" fill={strokePrimary} />
          <circle cx="134" cy="48" r="2.5" fill={strokePrimary} />
        </g>
      );

    // IV: The Emperor — Sovereign architectural throne & Aries crest
    case 4:
      return (
        <g>
          <rect x="52" y="68" width="96" height="84" stroke={strokePrimary} strokeWidth="1.3" fill="none" />
          <line x1="42" y1="68" x2="158" y2="68" stroke={strokePrimary} strokeWidth="1.4" />
          <line x1="42" y1="152" x2="158" y2="152" stroke={strokePrimary} strokeWidth="1.4" />
          <path d="M100 68 V36 M100 54 C84 30 66 36 68 52 M100 54 C116 30 134 36 132 52" fill="none" stroke={strokeAccent} strokeWidth="1.35" />
          <circle cx="100" cy="110" r="16" stroke={strokePrimary} strokeWidth="1.2" fill="none" />
          <line x1="100" y1="86" x2="100" y2="134" stroke={strokePrimary} strokeWidth="0.9" strokeOpacity="0.6" />
          <line x1="76" y1="110" x2="124" y2="110" stroke={strokePrimary} strokeWidth="0.9" strokeOpacity="0.6" />
          <circle cx="100" cy="110" r="4" fill={strokeAccent} />
        </g>
      );

    // V: The Hierophant — Triple tiered crown & crossed sanctuary keys
    case 5:
      return (
        <g>
          <line x1="100" y1="30" x2="100" y2="102" stroke={strokePrimary} strokeWidth="1.4" />
          <line x1="84" y1="46" x2="116" y2="46" stroke={strokePrimary} strokeWidth="1.25" />
          <line x1="74" y1="64" x2="126" y2="64" stroke={strokePrimary} strokeWidth="1.25" />
          <line x1="64" y1="82" x2="136" y2="82" stroke={strokePrimary} strokeWidth="1.25" />
          <line x1="64" y1="156" x2="136" y2="104" stroke={strokeAccent} strokeWidth="1.35" />
          <line x1="136" y1="156" x2="64" y2="104" stroke={strokePrimary} strokeWidth="1.35" />
          <circle cx="62" cy="158" r="9" stroke={strokePrimary} strokeWidth="1.2" fill="none" />
          <circle cx="138" cy="158" r="9" stroke={strokeAccent} strokeWidth="1.2" fill="none" />
          <circle cx="100" cy="30" r="3.5" fill={strokeAccent} />
        </g>
      );

    // VI: The Lovers — Interlocking vesica rings beneath solar apex
    case 6:
      return (
        <g>
          <circle cx="80" cy="114" r="32" stroke={strokePrimary} strokeWidth="1.3" fill="none" />
          <circle cx="120" cy="114" r="32" stroke={strokePrimary} strokeWidth="1.3" fill="none" />
          <polygon points="100,30 112,54 100,74 88,54" fill={strokeAccent} fillOpacity="0.85" />
          <line x1="100" y1="22" x2="100" y2="30" stroke={strokePrimary} strokeWidth="1.1" />
          <line x1="76" y1="42" x2="86" y2="48" stroke={strokePrimary} strokeWidth="1" strokeOpacity="0.7" />
          <line x1="124" y1="42" x2="114" y2="48" stroke={strokePrimary} strokeWidth="1" strokeOpacity="0.7" />
          <circle cx="100" cy="114" r="5" fill={strokeAccent} />
        </g>
      );

    // VII: The Chariot — Starred canopy arch, spearhead & twin wheels
    case 7:
      return (
        <g>
          <path d="M56 76 V50 H144 V76" fill="none" stroke={strokePrimary} strokeWidth="1.3" />
          <rect x="64" y="76" width="72" height="58" stroke={strokePrimary} strokeWidth="1.2" fill="none" />
          <circle cx="52" cy="128" r="18" stroke={strokePrimary} strokeWidth="1.25" fill="#061b2c" />
          <circle cx="148" cy="128" r="18" stroke={strokePrimary} strokeWidth="1.25" fill="#061b2c" />
          <polygon points="100,32 110,64 100,98 90,64" fill={strokeAccent} fillOpacity="0.85" />
          <circle cx="52" cy="128" r="4" fill={strokeAccent} />
          <circle cx="148" cy="128" r="4" fill={strokeAccent} />
        </g>
      );

    // VIII: Strength — Solar crown ring, lemniscate halo & crimson heart core
    case 8:
      return (
        <g>
          <path
            d="M100 44 C112 32 128 32 128 44 C128 56 112 56 100 44 C88 32 72 32 72 44 C72 56 88 56 100 44 Z"
            fill="none"
            stroke={strokePrimary}
            strokeWidth="1.3"
          />
          <circle cx="100" cy="114" r="42" stroke={strokePrimary} strokeWidth="1.2" fill="none" />
          <circle cx="100" cy="114" r="24" stroke={strokeAccent} strokeWidth="1.25" fill="none" />
          <polygon points="100,94 114,114 100,134 86,114" fill={strokeAccent} fillOpacity="0.85" />
          {Array.from({ length: 8 }).map((_, idx) => {
            const a = (idx * 45 * Math.PI) / 180;
            return (
              <line
                key={idx}
                x1={100 + Math.cos(a) * 42}
                y1={114 + Math.sin(a) * 42}
                x2={100 + Math.cos(a) * 52}
                y2={114 + Math.sin(a) * 52}
                stroke={strokePrimary}
                strokeWidth="1.1"
              />
            );
          })}
        </g>
      );

    // IX: The Hermit — Suspended mountain lantern & six-point beacon star
    case 9:
      return (
        <g>
          <line x1="100" y1="28" x2="100" y2="52" stroke={strokePrimary} strokeWidth="1.2" />
          <polygon points="74,52 126,52 138,88 122,146 78,146 62,88" fill="none" stroke={strokePrimary} strokeWidth="1.35" />
          <polygon points="100,70 120,108 80,108" fill="none" stroke={strokeAccent} strokeWidth="1.15" />
          <polygon points="100,122 120,84 80,84" fill="none" stroke={strokePrimary} strokeWidth="1.15" />
          <circle cx="100" cy="96" r="4.5" fill={strokeAccent} />
          <line x1="68" y1="158" x2="132" y2="158" stroke={strokePrimary} strokeWidth="1.2" strokeOpacity="0.65" />
        </g>
      );

    // X: Wheel of Fortune — Eight-spoke astrolabe wheel with cardinal nodes
    case 10:
      return (
        <g>
          <circle cx="100" cy="100" r="56" stroke={strokePrimary} strokeWidth="1.3" />
          <circle cx="100" cy="100" r="40" stroke={strokePrimary} strokeWidth="0.85" strokeOpacity="0.5" />
          <circle cx="100" cy="100" r="14" stroke={strokeAccent} strokeWidth="1.25" fill="none" />
          <circle cx="100" cy="100" r="4" fill={strokePrimary} />
          {Array.from({ length: 8 }).map((_, idx) => {
            const angle = (idx * 45 * Math.PI) / 180;
            return (
              <line
                key={idx}
                x1={100 + Math.cos(angle) * 14}
                y1={100 + Math.sin(angle) * 14}
                x2={100 + Math.cos(angle) * 56}
                y2={100 + Math.sin(angle) * 56}
                stroke={idx % 2 === 0 ? strokePrimary : strokeAccent}
                strokeWidth="1"
                strokeOpacity="0.85"
              />
            );
          })}
          <polygon points="100,26 106,36 100,46 94,36" fill={strokeAccent} />
          <circle cx="100" cy="166" r="4" stroke={strokePrimary} strokeWidth="1.1" fill="none" />
        </g>
      );

    // XI: Justice — Upright sword bisecting balanced scales
    case 11:
      return (
        <g>
          <line x1="100" y1="28" x2="100" y2="162" stroke={strokePrimary} strokeWidth="1.45" />
          <polygon points="100,22 106,36 100,44 94,36" fill={strokeAccent} />
          <line x1="78" y1="152" x2="122" y2="152" stroke={strokePrimary} strokeWidth="1.4" />
          <line x1="46" y1="72" x2="154" y2="72" stroke={strokePrimary} strokeWidth="1.3" />
          <line x1="56" y1="72" x2="44" y2="114" stroke={strokePrimary} strokeWidth="0.9" />
          <line x1="56" y1="72" x2="68" y2="114" stroke={strokePrimary} strokeWidth="0.9" />
          <path d="M40 114 A16 10 0 0 0 72 114 Z" stroke={strokePrimary} strokeWidth="1.15" fill="none" />
          <line x1="144" y1="72" x2="132" y2="114" stroke={strokePrimary} strokeWidth="0.9" />
          <line x1="144" y1="72" x2="156" y2="114" stroke={strokePrimary} strokeWidth="0.9" />
          <path d="M128 114 A16 10 0 0 0 160 114 Z" stroke={strokePrimary} strokeWidth="1.15" fill="none" />
          <circle cx="100" cy="72" r="4.5" fill={strokeAccent} />
        </g>
      );

    // XII: The Hanged One — Top crossbeam, suspension cord & inverted pendulum triangle + lower halo
    case 12:
      return (
        <g>
          <line x1="44" y1="38" x2="156" y2="38" stroke={strokePrimary} strokeWidth="1.5" />
          <line x1="56" y1="38" x2="56" y2="54" stroke={strokePrimary} strokeWidth="1.1" strokeOpacity="0.65" />
          <line x1="144" y1="38" x2="144" y2="54" stroke={strokePrimary} strokeWidth="1.1" strokeOpacity="0.65" />
          <line x1="100" y1="38" x2="100" y2="74" stroke={strokePrimary} strokeWidth="1.3" />
          <polygon points="62,74 138,74 100,136" fill="none" stroke={strokePrimary} strokeWidth="1.4" />
          <line x1="80" y1="98" x2="120" y2="98" stroke={strokeAccent} strokeWidth="1.1" />
          <circle cx="100" cy="146" r="22" stroke={strokeAccent} strokeWidth="1.25" strokeDasharray="3 3" fill="none" />
          <circle cx="100" cy="146" r="5" fill={strokeAccent} />
        </g>
      );

    // XIII: Death — Occulted solar eclipse + curved sickle crescent & mystic spark
    case 13:
      return (
        <g>
          <circle cx="90" cy="88" r="30" stroke={strokePrimary} strokeWidth="1.3" fill="none" />
          <circle cx="106" cy="88" r="28" stroke={strokeAccent} strokeWidth="1.35" fill="#061b2c" fillOpacity="0.92" />
          <path
            d="M48 128 C66 164 128 168 156 122 C132 148 80 150 48 128 Z"
            fill="none"
            stroke={strokePrimary}
            strokeWidth="1.4"
          />
          <line x1="146" y1="92" x2="158" y2="124" stroke={strokePrimary} strokeWidth="1.25" />
          <polygon points="100,30 105,42 117,47 105,52 100,64 95,52 83,47 95,42" fill={strokeAccent} fillOpacity="0.85" />
        </g>
      );

    // XIV: Temperance — Twin alchemical vessels connected by flowing wave
    case 14:
      return (
        <g>
          <polygon points="56,50 86,50 76,82 66,82" fill="none" stroke={strokePrimary} strokeWidth="1.3" />
          <polygon points="114,122 144,122 138,154 120,154" fill="none" stroke={strokePrimary} strokeWidth="1.3" />
          <path
            d="M74 82 C92 94 84 114 102 112 C118 110 112 122 126 122"
            fill="none"
            stroke={strokeAccent}
            strokeWidth="1.5"
          />
          <rect x="84" y="84" width="32" height="32" stroke={strokePrimary} strokeWidth="0.9" strokeOpacity="0.45" fill="none" />
          <polygon points="100,88 112,110 88,110" stroke={strokePrimary} strokeWidth="1" fill="none" />
        </g>
      );

    // XV: The Devil — Inverted pentagram & twin fractured chain links
    case 15:
      return (
        <g>
          <circle cx="100" cy="88" r="44" stroke={strokeAccent} strokeWidth="1.2" fill="none" />
          <polygon
            points="100,130 74,54 138,100 62,100 126,54"
            fill="none"
            stroke={strokePrimary}
            strokeWidth="1.25"
          />
          <circle cx="100" cy="88" r="5" fill={strokeAccent} />
          <rect x="54" y="142" width="38" height="16" rx="8" stroke={strokePrimary} strokeWidth="1.25" fill="none" />
          <rect x="108" y="142" width="38" height="16" rx="8" stroke={strokePrimary} strokeWidth="1.25" fill="none" />
        </g>
      );

    // XVI: The Tower — Crowned spire struck by jagged crimson lightning
    case 16:
      return (
        <g>
          <polygon points="74,162 82,78 118,78 126,162" fill="none" stroke={strokePrimary} strokeWidth="1.35" />
          <line x1="66" y1="162" x2="134" y2="162" stroke={strokePrimary} strokeWidth="1.4" />
          <polyline
            points="78,66 86,52 100,62 114,50 122,66"
            fill="none"
            stroke={strokePrimary}
            strokeWidth="1.2"
            transform="rotate(-12 100 60)"
          />
          <polyline
            points="142,26 106,62 122,68 88,112"
            fill="none"
            stroke={strokeAccent}
            strokeWidth="1.8"
          />
          <circle cx="62" cy="96" r="2.5" fill={strokeAccent} />
          <circle cx="144" cy="108" r="2.5" fill={strokePrimary} />
        </g>
      );

    // XVII: The Star — Polaris octagram & twin pouring stream arcs
    case 17:
      return (
        <g>
          <polygon
            points="100,32 108,74 146,56 116,86 154,96 116,106 146,136 108,118 100,156 92,118 54,136 84,106 46,96 84,86 54,56 92,74"
            fill="none"
            stroke={strokePrimary}
            strokeWidth="1.2"
          />
          <circle cx="100" cy="96" r="6" fill={strokeAccent} />
          <circle cx="54" cy="42" r="2.5" fill={strokePrimary} />
          <circle cx="146" cy="42" r="2.5" fill={strokePrimary} />
          <path d="M44 162 Q72 150 100 162 T156 162" fill="none" stroke={strokeAccent} strokeWidth="1.25" />
        </g>
      );

    // XVIII: The Moon — Waning lunar halo over twin watchtowers & winding path
    case 18:
      return (
        <g>
          <circle cx="100" cy="68" r="30" stroke={strokePrimary} strokeWidth="1.2" fill="none" />
          <path d="M106 46 A22 22 0 1 0 106 90 A16 20 0 1 1 106 46 Z" fill={strokeAccent} fillOpacity="0.8" />
          <rect x="44" y="106" width="22" height="50" stroke={strokePrimary} strokeWidth="1.2" fill="none" />
          <rect x="134" y="106" width="22" height="50" stroke={strokePrimary} strokeWidth="1.2" fill="none" />
          <path d="M100 164 C86 146 114 132 100 112" fill="none" stroke={strokePrimary} strokeWidth="1.35" />
          <line x1="36" y1="156" x2="164" y2="156" stroke={strokePrimary} strokeWidth="1" strokeOpacity="0.5" />
        </g>
      );

    // XIX: The Sun — Radiant solar disc, 16 rays & zenith crown diamond
    case 19:
      return (
        <g>
          <circle cx="100" cy="104" r="26" stroke={strokePrimary} strokeWidth="1.35" fill="none" />
          <circle cx="100" cy="104" r="9" fill={strokeAccent} fillOpacity="0.9" />
          {Array.from({ length: 16 }).map((_, idx) => {
            const angle = (idx * 22.5 * Math.PI) / 180;
            const r1 = 31;
            const r2 = idx % 2 === 0 ? 60 : 46;
            return (
              <line
                key={idx}
                x1={100 + Math.cos(angle) * r1}
                y1={104 + Math.sin(angle) * r1}
                x2={100 + Math.cos(angle) * r2}
                y2={104 + Math.sin(angle) * r2}
                stroke={idx % 2 === 0 ? strokePrimary : strokeAccent}
                strokeWidth={idx % 2 === 0 ? "1.3" : "0.95"}
              />
            );
          })}
          <polygon points="100,24 106,34 100,44 94,34" fill={strokePrimary} />
        </g>
      );

    // XX: Judgement — Celestial heraldic trumpet & rising winged cross
    case 20:
      return (
        <g>
          <path d="M94 30 L106 30 L114 78 L136 96 L64 96 L86 78 Z" fill="none" stroke={strokePrimary} strokeWidth="1.3" />
          <line x1="100" y1="96" x2="100" y2="112" stroke={strokeAccent} strokeWidth="1.2" />
          <line x1="76" y1="138" x2="124" y2="138" stroke={strokePrimary} strokeWidth="1.35" />
          <line x1="100" y1="114" x2="100" y2="164" stroke={strokePrimary} strokeWidth="1.35" />
          <path d="M46 130 Q72 114 96 132" fill="none" stroke={strokeAccent} strokeWidth="1.15" />
          <path d="M154 130 Q128 114 104 132" fill="none" stroke={strokeAccent} strokeWidth="1.15" />
        </g>
      );

    // XXI: The World — Cosmic laurel wreath enclosing dancer diamond & 4 corner sigils
    case 21:
      return (
        <g>
          <ellipse cx="100" cy="100" rx="42" ry="56" stroke={strokePrimary} strokeWidth="1.35" fill="none" />
          <ellipse cx="100" cy="100" rx="34" ry="48" stroke={strokeAccent} strokeWidth="0.9" strokeDasharray="4 4" fill="none" />
          <polygon points="100,66 116,100 100,134 84,100" stroke={strokePrimary} strokeWidth="1.25" fill="none" />
          <circle cx="100" cy="100" r="4.5" fill={strokeAccent} />
          <circle cx="44" cy="44" r="5" stroke={strokePrimary} strokeWidth="1.1" fill="none" />
          <circle cx="156" cy="44" r="5" stroke={strokePrimary} strokeWidth="1.1" fill="none" />
          <circle cx="44" cy="156" r="5" stroke={strokePrimary} strokeWidth="1.1" fill="none" />
          <circle cx="156" cy="156" r="5" stroke={strokePrimary} strokeWidth="1.1" fill="none" />
        </g>
      );

    default:
      return <MotifFallback motif={card.motif} />;
  }
}

function MotifFallback({ motif }: { motif: TarotMotif }) {
  const strokePrimary = "#f7dcb8";
  const strokeAccent = "#dc4e41";
  switch (motif) {
    case "sunburst":
    case "star":
      return (
        <g>
          <circle cx="100" cy="100" r="40" stroke={strokePrimary} strokeWidth="1.2" fill="none" />
          <circle cx="100" cy="100" r="7" fill={strokeAccent} />
        </g>
      );
    default:
      return (
        <g>
          <polygon points="100,40 148,100 100,160 52,100" stroke={strokePrimary} strokeWidth="1.3" fill="none" />
          <circle cx="100" cy="100" r="6" fill={strokeAccent} />
        </g>
      );
  }
}

export function TarotCardBack({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative aspect-[2/3] w-full rounded-none bg-[#061b2c] border border-[#f7dcb8]/35 overflow-hidden select-none shadow-[0_14px_32px_-18px_rgba(0,0,0,0.9)] ${className}`}
    >
      {/* Subtle radial ember & midnight gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(184, 50, 38, 0.16) 0%, rgba(11, 32, 51, 0.5) 48%, rgba(2, 19, 34, 0.92) 100%)",
        }}
      />

      {/* Double inner hairline frame */}
      <div
        className={`absolute ${
          compact ? "inset-1" : "inset-2"
        } border border-[#f7dcb8]/30 pointer-events-none`}
      />
      <div
        className={`absolute ${
          compact ? "inset-2" : "inset-3.5"
        } border border-[#f7dcb8]/15 pointer-events-none`}
      />

      {/* Sacred astrolabe back geometry */}
      <svg
        viewBox="0 0 200 300"
        className="relative z-10 w-full h-full"
        aria-hidden="true"
      >
        {/* Corner geometric accents */}
        <path d="M22 36 V22 H36" fill="none" stroke="#f7dcb8" strokeWidth="1" strokeOpacity="0.45" />
        <path d="M164 22 H178 V36" fill="none" stroke="#f7dcb8" strokeWidth="1" strokeOpacity="0.45" />
        <path d="M22 264 V278 H36" fill="none" stroke="#f7dcb8" strokeWidth="1" strokeOpacity="0.45" />
        <path d="M164 278 H178 V264" fill="none" stroke="#f7dcb8" strokeWidth="1" strokeOpacity="0.45" />

        {/* Vertical axis line */}
        <line x1="100" y1="30" x2="100" y2="270" stroke="#f7dcb8" strokeWidth="0.7" strokeOpacity="0.25" />
        <line x1="34" y1="150" x2="166" y2="150" stroke="#f7dcb8" strokeWidth="0.7" strokeOpacity="0.25" />

        {/* Concentric celestial rings */}
        <circle cx="100" cy="150" r="64" fill="none" stroke="#f7dcb8" strokeWidth="0.9" strokeOpacity="0.45" />
        <circle
          cx="100"
          cy="150"
          r="54"
          fill="none"
          stroke="#f7dcb8"
          strokeWidth="0.75"
          strokeOpacity="0.3"
          strokeDasharray="3 4"
        />
        <circle cx="100" cy="150" r="32" fill="none" stroke="#b83226" strokeWidth="1.1" strokeOpacity="0.85" />

        {/* Outer rotated squares */}
        <rect
          x="56"
          y="106"
          width="88"
          height="88"
          fill="none"
          stroke="#f7dcb8"
          strokeWidth="0.75"
          strokeOpacity="0.32"
        />
        <rect
          x="56"
          y="106"
          width="88"
          height="88"
          fill="none"
          stroke="#f7dcb8"
          strokeWidth="0.75"
          strokeOpacity="0.32"
          transform="rotate(45 100 150)"
        />

        {/* Eight-point celestial star */}
        <polygon
          points="100,82 110,136 164,150 110,164 100,218 90,164 36,150 90,136"
          fill="none"
          stroke="#f7dcb8"
          strokeWidth="1.05"
          strokeOpacity="0.8"
        />
        <circle cx="100" cy="150" r="7" fill="#b83226" fillOpacity="0.85" />
        <circle cx="100" cy="150" r="3" fill="#f7dcb8" />

        {/* Top & Bottom diamond markers */}
        <polygon points="100,44 108,58 100,72 92,58" fill="none" stroke="#f7dcb8" strokeWidth="0.9" strokeOpacity="0.55" />
        <polygon points="100,228 108,242 100,256 92,242" fill="none" stroke="#f7dcb8" strokeWidth="0.9" strokeOpacity="0.55" />
      </svg>
    </div>
  );
}

export function TarotCardFace({
  card,
  isReversed = false,
  lang,
  cardName,
  archetypeLabel,
  className = "",
}: {
  card: TarotCard;
  isReversed?: boolean;
  lang?: Locale;
  cardName?: string;
  archetypeLabel?: string;
  className?: string;
}) {
  const { locale, dict } = useI18n();
  const resolvedLang = lang ?? locale;
  const resolvedDict = lang ? getDictionary(lang) : dict;
  const el = ELEMENT_STYLES[card.element];
  const elementLabel = resolvedDict.reading.elements[card.element];
  const resolvedName = cardName ?? card.name[resolvedLang];
  const resolvedArchetype = archetypeLabel ?? card.archetype[resolvedLang];

  return (
    <div
      className={`relative aspect-[2/3] w-full rounded-none bg-[#0b2033] border border-[#f7dcb8]/35 overflow-hidden flex flex-col justify-between p-3 sm:p-4 select-none shadow-[0_20px_44px_-20px_rgba(0,0,0,0.88)] ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 50% 44%, ${el.glow} 0%, rgba(11, 32, 51, 0.92) 60%, rgba(2, 19, 34, 0.98) 100%)`,
      }}
    >
      {/* Inner double hairline frame */}
      <div className="absolute inset-1.5 border border-[#f7dcb8]/25 pointer-events-none" />

      {/* Top row: Roman numeral & Elemental hairline indicator */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-1 pt-0.5">
        <span className="font-display text-sm sm:text-base font-semibold tracking-[0.18em] text-[#f7dcb8]">
          {card.roman}
        </span>
        <span
          className={`inline-flex items-center gap-1.5 px-2 py-0.5 border text-[9px] tracking-[0.18em] uppercase font-medium ${el.badge}`}
        >
          <span className={`w-2.5 h-[1.5px] ${el.line}`} />
          {elementLabel}
        </span>
      </div>

      {/* Center geometric emblem (rotates 180deg when reversed) */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-1">
        <svg
          viewBox="0 0 200 200"
          className={`w-[78%] h-auto max-h-full transition-transform duration-500 ${
            isReversed ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        >
          <ArcanaGlyph card={card} />
        </svg>
      </div>

      {/* Bottom card title & archetype */}
      <div className="relative z-10 border-t border-[#f7dcb8]/20 pt-2 pb-0.5 px-1 text-center">
        <div className="font-display text-base sm:text-lg font-medium leading-tight text-[#f7dcb8] tracking-wide truncate">
          {resolvedName}
        </div>
        <div className="mt-0.5 text-[10px] sm:text-[11px] text-[#c4cad2]/80 tracking-wide truncate">
          {resolvedArchetype}
        </div>
      </div>
    </div>
  );
}

export function FlippableTarotCard({
  card,
  isFlipped,
  isReversed = false,
  lang,
  onFlip,
  className = "",
}: {
  card: TarotCard;
  isFlipped: boolean;
  isReversed?: boolean;
  lang?: Locale;
  onFlip?: () => void;
  className?: string;
}) {
  const { locale } = useI18n();
  const resolvedLang = lang ?? locale;
  const canClick = !isFlipped && typeof onFlip === "function";

  return (
    <div
      role={canClick ? "button" : undefined}
      tabIndex={canClick ? 0 : undefined}
      onClick={canClick ? onFlip : undefined}
      onKeyDown={
        canClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onFlip();
              }
            }
          : undefined
      }
      aria-label={canClick ? `Flip card ${card.roman}` : card.name[resolvedLang]}
      className={`perspective-1200 relative aspect-[2/3] w-full ${
        canClick ? "cursor-pointer group" : ""
      } ${className}`}
    >
      <div
        className={`preserve-3d relative w-full h-full transition-transform duration-700 ease-out ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Face-down Back */}
        <div className="backface-hidden absolute inset-0 w-full h-full">
          <TarotCardBack className="w-full h-full transition-colors group-hover:border-[#dc4e41]" />
        </div>

        {/* Revealed Front */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 w-full h-full">
          <TarotCardFace
            card={card}
            isReversed={isReversed}
            lang={resolvedLang}
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}

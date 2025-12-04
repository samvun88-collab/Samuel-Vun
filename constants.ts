import { Slide, BibleSection } from './types';

export const SLIDES: Slide[] = [
  {
    id: 1,
    idToRoman: "I",
    title: "THE NEXT ERA OF STREETWEAR (2026)",
    subtitle: "A strategic blueprint for founders entering the new landscape.",
    content: {
      type: 'text',
      text: "By Nigo × Jeff Staple × George Heaton × Derek Zoolander"
    }
  },
  {
    id: 2,
    idToRoman: "II",
    title: "Executive Summary",
    subtitle: "Streetwear isn’t dying — it’s evolving.",
    content: {
      type: 'list',
      items: [
        "Identity",
        "Craftsmanship",
        "Community",
        "Innovation",
        "Authenticity (really, really, ridiculously authentic)"
      ]
    }
  },
  {
    id: 3,
    idToRoman: "III",
    title: "The Current Landscape (2025)",
    content: {
      type: 'key-value',
      pairs: [
        { key: "What's Working", value: "Strong cultural identity, Premium fabrics & fits, Character-driven designs, Community-based launches, Tech-street & gym-to-street crossover" },
        { key: "What's Not Working", value: "Copycat silhouettes, Cheap blanks + basic logos, Fake scarcity, AI graphics with no soul, Overhyped, underbuilt brands" }
      ]
    }
  },
  {
    id: 4,
    idToRoman: "IV",
    title: "Market Gaps",
    content: {
      type: 'list',
      items: [
        "No new dominant streetwear movement",
        "Shortage of brands blending: innovation, luxury discipline, real street DNA",
        "Weak product obsession",
        "Lack of emotional storytelling",
        "No 'cultural world-building'"
      ]
    }
  },
  {
    id: 5,
    idToRoman: "V",
    title: "Opportunity Areas for 2026",
    content: {
      type: 'key-value',
      pairs: [
        { key: "Nigo", value: "World-building, mascots, collectible culture." },
        { key: "Staple", value: "Community as infrastructure." },
        { key: "Heaton", value: "Premium + performance + relentless refinement." },
        { key: "Zoolander", value: "Authenticity + attitude + courage to be 'different but beautiful.'" }
      ]
    }
  },
  {
    id: 6,
    idToRoman: "VI",
    title: "Strategy Pillars",
    content: {
      type: 'key-value',
      pairs: [
        { key: "Identity First", value: "Build a world, not a wardrobe." },
        { key: "Community Before Product", value: "Storytelling > selling." },
        { key: "Product as Obsession", value: "Elevated fabrics, iconic fits, detail discipline." },
        { key: "Premium Positioning", value: "Photography, presentation, and creative direction must feel high-end." },
        { key: "Innovation Over Nostalgia", value: "Stop repeating the past — define the future." }
      ]
    }
  },
  {
    id: 7,
    idToRoman: "VII",
    title: "Practical Roadmap",
    content: {
      type: 'roadmap',
      pairs: [
        { key: "Q1", value: "Brand foundation + world creation" },
        { key: "Q2", value: "Product development + fit refinement" },
        { key: "Q3", value: "Community building + soft drops" },
        { key: "Q4", value: "Signature capsule rollout + IRL events" }
      ]
    }
  },
  {
    id: 8,
    idToRoman: "VIII",
    title: "Signature Questions to Answer",
    content: {
      type: 'list',
      items: [
        "What world does your brand belong to?",
        "What emotional problem does it solve?",
        "What fit will you become famous for?",
        "What story can only you tell?",
        "Why does your brand matter today?"
      ]
    }
  },
  {
    id: 9,
    idToRoman: "IX",
    title: "Closing Quote",
    content: {
      type: 'quote',
      text: "Streetwear doesn’t need another logo.\nIt needs another leader.",
      author: "The Roundtable"
    }
  }
];

export const BRAND_BIBLE: BibleSection[] = [
  {
    id: "essence",
    title: "SECTION 1 — Brand Essence",
    content: {
      subsections: [
        {
          heading: "Core Identity",
          body: [
            "A streetwear brand that blends:",
            "• Premium craftsmanship",
            "• Character-driven storytelling",
            "• Performance-ready silhouettes",
            "• A founder-led worldview"
          ]
        },
        {
          heading: "Brand Motto",
          body: "“Make culture wearable.”"
        }
      ]
    }
  },
  {
    id: "values",
    title: "SECTION 2 — Brand Values",
    content: {
      subsections: [
        { heading: "Craftsmanship", body: "Every thread matters." },
        { heading: "Uniqueness", body: "No copying. Create your own visual language." },
        { heading: "Community", body: "Build relationships, not customers." },
        { heading: "Progressiveness", body: "Lead, don’t follow." },
        { heading: "Soulfulness", body: "Designs with depth, not decoration." }
      ]
    }
  },
  {
    id: "aesthetic",
    title: "SECTION 3 — Brand Aesthetic",
    content: {
      subsections: [
        {
          heading: "Visual Language",
          body: [
            "Clean premium silhouettes",
            "Bold character/icon motifs",
            "Urban + tech fusion",
            "Rich neutrals with defined signature color",
            "Minimalist but expressive storytelling"
          ]
        },
        {
          heading: "Signature Elements",
          body: [
            "Mascot or symbol",
            "Distinct typography",
            "Unifying visual 'world'",
            "Functional detailing"
          ]
        }
      ]
    }
  },
  {
    id: "product",
    title: "SECTION 4 — Product Philosophy",
    content: {
      subsections: [
        {
          heading: "What You Stand For",
          body: [
            "Elite fits",
            "High-quality fabrics",
            "Longevity > trends",
            "Limited pieces, unlimited intention"
          ]
        },
        {
          heading: "Categories",
          body: [
            "Hoodies with perfect drape",
            "Premium tees (weight-balanced)",
            "Functional outerwear",
            "Tech pants / gym-to-street bottoms",
            "Accessories with personality"
          ]
        }
      ]
    }
  },
  {
    id: "customer",
    title: "SECTION 5 — Customer Avatar",
    content: {
      subsections: [
        { heading: "Demographic", body: "18–35, fashion-aware, brand-loyal, urban lifestyle." },
        { heading: "Psychographic", body: ["Buys meaning, not merch", "Wants community + identity", "Values quality and storytelling", "Seeks pieces that feel 'special'"] }
      ]
    }
  },
  {
    id: "communication",
    title: "SECTION 6 — Communication Style",
    content: {
      subsections: [
        { heading: "Tone", body: ["Confident", "Artistic", "Honest", "Slightly rebellious", "Founder-focused"] },
        { heading: "Visual Style", body: ["High contrast", "Clean photography", "Urban textures", "Thoughtful storytelling captions"] }
      ]
    }
  },
  {
    id: "story",
    title: "SECTION 7 — Brand Story Framework",
    content: {
      subsections: [
        { heading: "Framework", body: ["Who you are", "Why you create", "What world your brand belongs to", "Your hero product", "Your community mission"] }
      ]
    }
  },
  {
    id: "launch",
    title: "SECTION 8 — Launch Strategy",
    content: {
      subsections: [
        { heading: "Phase 1: Build the World", body: "Introduce mascot/identity, Share founder story, Show behind-the-scenes" },
        { heading: "Phase 2: Community First", body: "Surveys, Livestream design sessions, Discord / WhatsApp community" },
        { heading: "Phase 3: Drop 001", body: "1 hero product, Limited, high-quality, IRL event or experience" }
      ]
    }
  }
];
import { describe, it, expect } from "vitest";
import {
  SITE_CONFIG,
  NAV_LINKS,
  SERVICES,
  BENEFITS,
  TESTIMONIALS,
  STATS,
  FAQ_ITEMS,
} from "../constants";

describe("SITE_CONFIG", () => {
  it("has required fields", () => {
    expect(SITE_CONFIG.name).toBeTruthy();
    expect(SITE_CONFIG.phone).toBeTruthy();
    expect(SITE_CONFIG.email).toBeTruthy();
    expect(SITE_CONFIG.whatsapp).toBeTruthy();
    expect(SITE_CONFIG.address).toBeTruthy();
  });

  it("has real phone number", () => {
    expect(SITE_CONFIG.phone).toBe("+56984429171");
  });

  it("has real whatsapp number", () => {
    expect(SITE_CONFIG.whatsapp).toBe("56984429171");
  });
});

describe("NAV_LINKS", () => {
  it("has links", () => {
    expect(NAV_LINKS.length).toBeGreaterThan(0);
  });

  it("each link has label and href", () => {
    NAV_LINKS.forEach((link) => {
      expect(link.label).toBeTruthy();
      expect(link.href).toMatch(/^(#|\/#|\/)/);
    });
  });
});

describe("SERVICES", () => {
  it("has services", () => {
    expect(SERVICES.length).toBeGreaterThan(0);
  });

  it("each service has icon, title and description", () => {
    SERVICES.forEach((service) => {
      expect(service.icon).toBeDefined();
      expect(service.title).toBeTruthy();
      expect(service.description).toBeTruthy();
    });
  });
});

describe("BENEFITS", () => {
  it("has benefits", () => {
    expect(BENEFITS.length).toBeGreaterThan(0);
  });

  it("each benefit has icon, title and description", () => {
    BENEFITS.forEach((benefit) => {
      expect(benefit.icon).toBeDefined();
      expect(benefit.title).toBeTruthy();
      expect(benefit.description).toBeTruthy();
    });
  });
});

describe("TESTIMONIALS", () => {
  it("has testimonials", () => {
    expect(TESTIMONIALS.length).toBeGreaterThan(0);
  });

  it("each testimonial has name, comment and rating", () => {
    TESTIMONIALS.forEach((testimonial) => {
      expect(testimonial.name).toBeTruthy();
      expect(testimonial.comment).toBeTruthy();
      expect(testimonial.rating).toBeGreaterThanOrEqual(1);
      expect(testimonial.rating).toBeLessThanOrEqual(5);
    });
  });
});

describe("STATS", () => {
  it("has stats", () => {
    expect(STATS.length).toBeGreaterThan(0);
  });

  it("each stat has value, suffix and label", () => {
    STATS.forEach((stat) => {
      expect(stat.value).toBeGreaterThan(0);
      expect(stat.suffix).toBeTruthy();
      expect(stat.label).toBeTruthy();
    });
  });
});

describe("FAQ_ITEMS", () => {
  it("has FAQ items", () => {
    expect(FAQ_ITEMS.length).toBeGreaterThan(0);
  });

  it("each item has question and answer", () => {
    FAQ_ITEMS.forEach((item) => {
      expect(item.question).toBeTruthy();
      expect(item.answer).toBeTruthy();
    });
  });
});

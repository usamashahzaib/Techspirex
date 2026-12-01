import { describe, expect, it } from "vitest";
import { classifyLink } from "@/lib/analytics/click-tracker";

const origin = "https://www.techspirex.com";

describe("classifyLink", () => {
  it("names contact-intent links", () => {
    expect(classifyLink("mailto:info@techspirex.com", origin)).toBe("email_click");
    expect(classifyLink("tel:+447708626539", origin)).toBe("phone_click");
    expect(classifyLink("https://wa.me/923714156567?text=hi", origin)).toBe("whatsapp_click");
    expect(classifyLink("/contact?path=call", origin)).toBe("book_call_click");
    expect(classifyLink("/contact?path=brief", origin)).toBe("brief_cta_click");
    expect(classifyLink("/contact", origin)).toBe("brief_cta_click");
  });

  it("ignores ordinary navigation and other sites", () => {
    expect(classifyLink("/work", origin)).toBeNull();
    expect(classifyLink("https://example.com/contact", origin)).toBeNull();
    expect(classifyLink("", origin)).toBeNull();
  });
});

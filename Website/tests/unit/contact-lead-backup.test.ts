import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const emailsSend = vi.fn();

vi.mock("resend", () => ({
  Resend: class {
    contacts = { create: vi.fn(), update: vi.fn() };
    emails = { send: emailsSend };
  },
}));

vi.mock("@/lib/security/form-guard", () => ({
  guardFormSubmission: vi.fn().mockResolvedValue({ ok: true }),
}));

process.env.RESEND_API_KEY = "re_test_key";
process.env.CONTACT_NOTIFICATION_EMAIL = "leads@techspirex.com";
process.env.LEAD_WEBHOOK_URL = "https://hooks.example.com/lead";

const { submitContactForm } = await import("../../features/contact/actions");

function validForm() {
  const form = new FormData();
  form.set("projectType", "Ecommerce");
  form.set("name", "Grace Hopper");
  form.set("email", "grace@example.com");
  form.set("goal", "Our checkout drops half the carts on mobile and we need it fixed.");
  form.set("cf-turnstile-response", "token");
  return form;
}

/* The webhook is the second copy of a lead, for when the notification email is lost. */
describe("submitContactForm: lead backup webhook", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    emailsSend.mockReset();
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("posts the full lead to the webhook", async () => {
    emailsSend.mockResolvedValue({ data: { id: "1" }, error: null });
    fetchMock.mockResolvedValue(new Response("ok", { status: 200 }));
    await submitContactForm({ status: "idle" }, validForm());
    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://hooks.example.com/lead");
    const body = JSON.parse(init.body);
    expect(body).toMatchObject({ name: "Grace Hopper", email: "grace@example.com", projectType: "Ecommerce" });
  });

  it("reports success when email fails but the backup holds the lead", async () => {
    emailsSend.mockResolvedValue({ data: null, error: { name: "application_error", message: "down" } });
    fetchMock.mockResolvedValue(new Response("ok", { status: 200 }));
    await expect(submitContactForm({ status: "idle" }, validForm())).resolves.toEqual({ status: "success" });
  });

  it("reports an error when both copies fail", async () => {
    emailsSend.mockResolvedValue({ data: null, error: { name: "application_error", message: "down" } });
    fetchMock.mockResolvedValue(new Response("nope", { status: 500 }));
    const result = await submitContactForm({ status: "idle" }, validForm());
    expect(result.status).toBe("error");
  });

  it("reports success when only the backup fails", async () => {
    emailsSend.mockResolvedValue({ data: { id: "1" }, error: null });
    fetchMock.mockRejectedValue(new Error("timeout"));
    await expect(submitContactForm({ status: "idle" }, validForm())).resolves.toEqual({ status: "success" });
  });
});

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/db", () => ({
  createLessonRequest: vi.fn().mockResolvedValue("WTLR-482731"),
}));

import { createLessonRequest } from "@/lib/db";
import { POST } from "./route";

const validBody = {
  learnerName: "Naledi Dube",
  studentType: "south_africa",
  gradeLevel: "Grade 10",
  subject: "Mathematics",
  learningGoal: "Struggling with algebra basics",
  preferredTimes: "Weekday afternoons",
  contactName: "Thandi Dube",
  email: "thandi@example.com",
  phone: "0712345678",
  acceptPrivacy: true,
};

function makeRequest(body: unknown) {
  return new Request("http://localhost/api/lesson-requests", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/lesson-requests", () => {
  beforeEach(() => {
    vi.stubEnv("DATABASE_URL", "postgres://test:test@localhost:5432/test");
    vi.mocked(createLessonRequest).mockClear();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("accepts a valid request and returns a human-readable reference", async () => {
    const response = await POST(makeRequest(validBody));
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.reference).toBe("WTLR-482731");
    expect(json.error).toBeUndefined();
    expect(createLessonRequest).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["Grade 1", "Life Skills"],
    ["Grade 6", "History"],
    ["Grade 12", "Technical Sciences"],
  ])("accepts a lesson request for %s", async (gradeLevel, subject) => {
    const response = await POST(
      makeRequest({ ...validBody, gradeLevel, subject }),
    );

    expect(response.status).toBe(200);
    expect(createLessonRequest).toHaveBeenCalledWith(
      expect.objectContaining({ gradeLevel, subject }),
    );
  });

  it("keeps international requests on the existing subject list", async () => {
    const response = await POST(
      makeRequest({
        ...validBody,
        studentType: "international",
        gradeLevel: "Year 10",
        subject: "English",
      }),
    );

    expect(response.status).toBe(200);
  });

  it("rejects international subjects outside the existing subject list", async () => {
    const response = await POST(
      makeRequest({
        ...validBody,
        studentType: "international",
        gradeLevel: "Year 10",
        subject: "History",
      }),
    );
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.fields.subject).toBeDefined();
  });

  it.each([
    ["Grade 2", "Physical Sciences"],
    ["Grade 10", "Life Skills"],
    ["Grade 13", "Mathematics"],
  ])("rejects a subject or grade outside the offering for %s", async (gradeLevel, subject) => {
    const response = await POST(
      makeRequest({ ...validBody, gradeLevel, subject }),
    );
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.fields.subject ?? json.fields.gradeLevel).toBeDefined();
    expect(createLessonRequest).not.toHaveBeenCalled();
  });

  it("normalises optional learningGoal to an empty string when omitted", async () => {
    const { learningGoal, ...rest } = validBody;
    void learningGoal;

    const response = await POST(makeRequest(rest));

    expect(response.status).toBe(200);
    const call = vi.mocked(createLessonRequest).mock.calls[0][0];
    expect(call.learningGoal).toBe("");
  });

  it("rejects a request missing required fields with a 400 and field errors", async () => {
    const response = await POST(
      makeRequest({ ...validBody, email: "", acceptPrivacy: false }),
    );
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.fields.email).toBeDefined();
    expect(json.fields.acceptPrivacy).toBeDefined();
    expect(createLessonRequest).not.toHaveBeenCalled();
  });

  it("rejects an invalid email address", async () => {
    const response = await POST(
      makeRequest({ ...validBody, email: "not-an-email" }),
    );
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.fields.email).toBeDefined();
  });

  it("returns 503 without leaking configuration when DATABASE_URL is missing", async () => {
    vi.unstubAllEnvs();

    const response = await POST(makeRequest(validBody));
    const json = await response.json();

    expect(response.status).toBe(503);
    expect(json.error).not.toMatch(/DATABASE_URL/);
    expect(createLessonRequest).not.toHaveBeenCalled();
  });

  it("never exposes internal database errors to the client", async () => {
    vi.mocked(createLessonRequest).mockRejectedValueOnce(
      new Error("connection to server at db-host failed: password authentication failed"),
    );

    const response = await POST(makeRequest(validBody));
    const json = await response.json();

    expect(response.status).toBe(500);
    expect(json.error).not.toMatch(/password/i);
    expect(json.error).not.toMatch(/db-host/);
  });

  it("ignores a client-supplied status or reference and never forwards them", async () => {
    const response = await POST(
      makeRequest({ ...validBody, status: "scheduled", reference: "WTLR-000001" }),
    );

    expect(response.status).toBe(200);
    const call = vi.mocked(createLessonRequest).mock.calls[0][0];
    expect(call).not.toHaveProperty("status");
    expect(call).not.toHaveProperty("reference");
  });
});

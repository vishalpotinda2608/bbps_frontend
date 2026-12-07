import { MOCK_MOBILE } from "./config";
import { mockBuyerUser } from "./data";

/** In-memory onboarding session for mock mode (persists in sessionStorage). */
export type MockStage =
  | "STAGE_NEW"
  | "STAGE_PAN"
  | "STAGE_BUSINESS_DETAILS"
  | "STAGE_BUSINESS_IDENTIFIER"
  | "STAGE_BUSINESS_ADDRESS"
  | "STAGE_BANK_ACCOUNT"
  | "STAGE_OTHER_DETAILS"
  | "STAGE_DOCUMENTS"
  | "REVIEW_DOCUMENTS"
  | "COMPLETED";

const STAGE_ORDER: MockStage[] = [
  "STAGE_NEW",
  "STAGE_PAN",
  "STAGE_BUSINESS_DETAILS",
  "STAGE_BUSINESS_IDENTIFIER",
  "STAGE_BUSINESS_ADDRESS",
  "STAGE_BANK_ACCOUNT",
  "STAGE_OTHER_DETAILS",
  "STAGE_DOCUMENTS",
  "REVIEW_DOCUMENTS",
  "COMPLETED",
];

const STAGE_KEY = "bbps_mock_stage";
const PAN_KEY = "bbps_mock_pan_verified";

function readStoredStage(): MockStage {
  try {
    const stored = sessionStorage.getItem(STAGE_KEY) as MockStage | null;
    if (stored && STAGE_ORDER.includes(stored)) return stored;
  } catch {
    /* ignore */
  }
  return "STAGE_NEW";
}

let stage: MockStage = readStoredStage();
let panVerified = false;
try {
  panVerified = sessionStorage.getItem(PAN_KEY) === "1";
} catch {
  /* ignore */
}

function persist() {
  try {
    sessionStorage.setItem(STAGE_KEY, stage);
    sessionStorage.setItem(PAN_KEY, panVerified ? "1" : "0");
  } catch {
    /* ignore */
  }
}

export function getMockStage(): MockStage {
  return stage;
}

export function setMockStage(next: MockStage) {
  stage = next;
  persist();
}

export function advanceMockStage(to?: MockStage) {
  if (to) {
    stage = to;
    persist();
    return stage;
  }
  const idx = STAGE_ORDER.indexOf(stage);
  if (idx >= 0 && idx < STAGE_ORDER.length - 1) {
    stage = STAGE_ORDER[idx + 1];
    persist();
  }
  return stage;
}

export function resetMockSession() {
  stage = "STAGE_NEW";
  panVerified = false;
  persist();
}

/** New / incomplete user until COMPLETED. */
export function mockUserExists(): boolean {
  return true;
}

export function getMockFetchUser() {
  if (stage === "COMPLETED") {
    return { ...mockBuyerUser, stage: "COMPLETED", profileStatus: "COMPLETED" };
  }

  // Demo: every incomplete stage still carries the full Acme profile so
  // onboarding forms open prefilled. Stage itself is unchanged.
  const completed = mockBuyerUser.pan.businesses[0];
  return {
    stage,
    mobile: MOCK_MOBILE,
    profileStatus: stage,
    pan: {
      panNumber: "ABCCE1234F",
      registeredName: "Acme Traders Pvt Ltd",
      panVerified: true,
      businesses: [completed],
    },
  };
}

export function markPanVerified() {
  panVerified = true;
  if (stage === "STAGE_NEW" || stage === "STAGE_PAN") {
    stage = "STAGE_BUSINESS_DETAILS";
  }
  persist();
}

export function applyOnboardingMutation(path: string) {
  const lower = path.toLowerCase();

  if (lower.includes("verify/pan")) {
    markPanVerified();
    return;
  }
  if (lower.includes("add-business-details")) {
    advanceMockStage("STAGE_BUSINESS_IDENTIFIER");
    return;
  }
  if (lower.includes("add-business-identifier")) {
    advanceMockStage("STAGE_BUSINESS_ADDRESS");
    return;
  }
  if (lower.includes("add-address")) {
    advanceMockStage("STAGE_BANK_ACCOUNT");
    return;
  }
  if (lower.includes("add-account-info")) {
    advanceMockStage("STAGE_OTHER_DETAILS");
    return;
  }
  if (lower.includes("user/other-details") && !lower.includes("/edit")) {
    advanceMockStage("STAGE_DOCUMENTS");
    return;
  }
  if (lower.includes("upload-document")) {
    advanceMockStage("REVIEW_DOCUMENTS");
    return;
  }
  if (lower.includes("regentity")) {
    advanceMockStage("COMPLETED");
  }
}

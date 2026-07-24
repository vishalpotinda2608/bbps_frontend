import { MOCK_BUYER_B2B_ID, MOCK_BUSINESS_ID, MOCK_MOBILE } from "./config";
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

  const emptyBusiness = {
    businessId: MOCK_BUSINESS_ID,
    legalBusinessName: "",
    brandName: "",
    contactNumber: MOCK_MOBILE,
    businessType: "",
    lineOfBusiness: "",
    b2BIds: [
      {
        b2bId: MOCK_BUYER_B2B_ID,
        b2bIdType: "PUBLIC",
        defaultB2bId: true,
        status: "ACTIVE",
        primaryIdentifier: {
          documentName: "GSTIN",
          documentId: "29AAAAA0000A1Z5",
          registeredName: "Acme Traders Pvt Ltd",
        },
        otherIdentifier: {
          documentName: "TAN",
          documentId: "BLRA12345B",
          registeredName: "Acme Traders Pvt Ltd",
        },
      },
    ],
    address: null as typeof mockBuyerUser.pan.businesses[0]["address"] | null,
    bankAccounts: [] as typeof mockBuyerUser.pan.businesses[0]["bankAccounts"],
    otherDetails: [] as typeof mockBuyerUser.pan.businesses[0]["otherDetails"],
    identifiers: [] as typeof mockBuyerUser.pan.businesses[0]["identifiers"],
    documents: [] as typeof mockBuyerUser.pan.businesses[0]["documents"],
  };

  if (stage === "STAGE_NEW" || stage === "STAGE_PAN") {
    return {
      stage,
      mobile: MOCK_MOBILE,
      profileStatus: stage,
      pan: panVerified
        ? {
            panNumber: "ABCDE1234F",
            registeredName: "Acme Traders Pvt Ltd",
            businesses: [emptyBusiness],
          }
        : {
            panNumber: "",
            registeredName: "",
            businesses: [emptyBusiness],
          },
    };
  }

  // Mid-onboarding: return progressive profile so review forms hydrate
  const completed = mockBuyerUser.pan.businesses[0];
  const stageIdx = STAGE_ORDER.indexOf(stage);
  return {
    stage,
    mobile: MOCK_MOBILE,
    profileStatus: stage,
    pan: {
      panNumber: "ABCDE1234F",
      registeredName: "Acme Traders Pvt Ltd",
      businesses: [
        {
          businessId: MOCK_BUSINESS_ID,
          legalBusinessName: completed.legalBusinessName,
          brandName: completed.brandName,
          contactNumber: completed.contactNumber,
          businessType: completed.businessType,
          lineOfBusiness: completed.lineOfBusiness,
          b2BIds: completed.b2BIds,
          address:
            stageIdx >= STAGE_ORDER.indexOf("STAGE_BUSINESS_ADDRESS")
              ? completed.address
              : null,
          bankAccounts:
            stageIdx >= STAGE_ORDER.indexOf("STAGE_BANK_ACCOUNT")
              ? completed.bankAccounts
              : [],
          otherDetails:
            stageIdx >= STAGE_ORDER.indexOf("STAGE_OTHER_DETAILS")
              ? completed.otherDetails
              : [],
          identifiers:
            stageIdx >= STAGE_ORDER.indexOf("STAGE_BUSINESS_IDENTIFIER")
              ? completed.identifiers
              : [],
          documents:
            stageIdx >= STAGE_ORDER.indexOf("STAGE_DOCUMENTS")
              ? completed.documents
              : [],
        },
      ],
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

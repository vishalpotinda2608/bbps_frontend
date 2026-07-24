import {
  CANCELLED_ICON,
  CIRCLE_CHECK,
  SENT_ICON,
  WARNING_ICON,
} from "@/constants/images";

export const getStatusIcon = (status: string): any => {
  switch (status) {
    case "ACTIVE":
    case "UPDATED":
    case "SUPPLIER_ACCEPTED":
      return { color: "#02AE47", Icon: CIRCLE_CHECK, status: status };

    case "ACCEPTED":
    case "PO Accepted":
    case "PO ACCEPTED":
      return { color: "#02AE47", Icon: CIRCLE_CHECK, status: "PO Accepted" };

    case "CREATED":
    case "PO Created":
    case "PO CREATED":
    case "SENT_TO_SUPPLIER":
    case "SENT TO SUPPLIER":
    case "Send to supplier":
    case "Send to Supplier":
      return { color: "#568EFF", Icon: SENT_ICON, status: "Sent to Supplier" };

    case "CREATION_IN_PROGRESS":
    case "UPDATION_IN_PROGRESS":
    case "Under Review":
    case "CANCELLATION_IN_PROGRESS":
      return { color: "#ee9025", Icon: WARNING_ICON, status: "Under Review" };

    case "CREATION_FAILED":
    case "UPDATION_FAILED":
    case "CANCEL_FAILED":
    case "SUPPLIER_REJECTED":
      return { color: "#e02424", Icon: CANCELLED_ICON, status: "Failed" };

    case "CANCELLED":
    case "PO Cancelled":
      return {
        color: "#e02424",
        Icon: CANCELLED_ICON,
        status: "PO Cancelled",
      };

    case "SUPPLIER_RETURNED":
      return { color: "#6b7280", Icon: WARNING_ICON, status: status };

    default:
      return { color: "#4B5563", Icon: WARNING_ICON, status };
  }
};



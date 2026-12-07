import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import onBoardingService from "@/services/onBoardingService";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCurrentStep, updateDocument } from "@/store/slices/onboardingSlice";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";
import { ADD_LOGO, DOCUMENT } from "@/constants/images";
import OtherDetails from "./OtherDetails";
import { isMockMode } from "@/mock";

/* ---------- helpers ---------- */
const isImage = (type?: string) =>
  type?.includes("image") ||
  type?.endsWith("png") ||
  type?.endsWith("jpg") ||
  type?.endsWith("jpeg");

const isPdf = (type?: string) => type?.includes("pdf") || type?.endsWith("pdf");

const OnboardingDocumentDetails = ({
  activeStep,
  setActiveStep,
}: {
  activeStep: number;
  setActiveStep: (step: number) => void;
}) => {
  const dispatch = useAppDispatch();

  const { businessIdentifier, businessDetails, documents } = useAppSelector(
    (state) => state.onboarding,
  );

  console.log(businessIdentifier);
  console.log(documents);
  const [docList, setdocList] = useState<any[]>([]);
  const [docs, setDocs] = useState<Record<string, string>>({});
  const [fileType, setFileType] = useState<Record<string, string>>({});

  /* ---------- FETCH DOCUMENT ---------- */
  const getDocumentPath = async (documentId: string) => {
    try {
      dispatch(updateLoadingDetails({ isLoading: true }));
      const response = await onBoardingService.downloadDocuments(documentId);

      if (response?.statusCode === 200 && response?.data?.content) {
        const isPdf = response.data.documentName?.endsWith(".pdf");
        console.log(isPdf);

        return {
          path: `data:${isPdf ? "application/pdf" : "image/png"};base64,${
            response.data.content
          }`,
          type: isPdf ? "application/pdf" : "image/png",
        };
      }
      return null;
    } catch (error) {
      console.error(error);
      return null;
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }
  };

  /* ---------- PREPARE DOCUMENT LIST ---------- */
  useEffect(() => {
    console.log("Hi");
    let uploadDocuments = [];
    const findPanIndex = documents.findIndex(
      (doc) => doc.documentName == "PAN",
    );
    if (findPanIndex == -1) {
      uploadDocuments.push({
        label: "PAN",
        required: true,
        fieldName: "PAN",
        path: "",
        type: "",
      });
    }

    const findPrimIndex = documents.findIndex(
      (doc) => doc.documentName == businessIdentifier.priDocumentType,
    );
    console.log(findPrimIndex);
    if (findPrimIndex == -1) {
      uploadDocuments.push({
        label: businessIdentifier.priDocumentType,
        required: false,
        fieldName: businessIdentifier.priDocumentType,
        path: "",
        type: "",
      });
    }

    // const findSecIndex = documents.findIndex(
    //   (doc) => doc.documentName == businessIdentifier.othDocumentType,
    // );
    // console.log(findSecIndex);
    // if (findSecIndex == -1) {
    //   uploadDocuments.push({
    //     label: businessIdentifier.othDocumentType,
    //     required: false,
    //     fieldName: businessIdentifier.othDocumentType,
    //     path: "",
    //     type: "",
    //   });
    // }

    if (uploadDocuments.length > 0) {
      setdocList((prev) => {
        const merged = [...prev, ...uploadDocuments];
        const uniqueByLabel = Array.from(
          new Map(merged.map((item) => [item.label, item])).values(),
        );
        uniqueByLabel.sort((a, b) => Number(b.required) - Number(a.required));

        return uniqueByLabel;
      });
    }

    const prepareDocList = async () => {
      const list = await Promise.all(
        documents.map(async (doc) => {
          const isRequired = doc.documentName === "PAN";
          const result = await getDocumentPath(doc.value);

          console.log(result.path);

          return {
            label: doc.documentName,
            required: isRequired,
            fieldName: doc.documentName,
            path: result?.path || null,
            type: result?.type || "",
          };
        }),
      );

      list.sort((a, b) => Number(b.required) - Number(a.required));

      setdocList((prev) => {
        const merged = [...prev, ...list];

        const uniqueByLabel = Array.from(
          new Map(merged.map((item) => [item.label, item])).values(),
        );

        uniqueByLabel.sort((a, b) => Number(b.required) - Number(a.required));

        return uniqueByLabel;
      });
    };

    if (documents?.length) {
      prepareDocList();
    }
  }, [documents]);

  /* ---------- FILE UPLOAD ---------- */
  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    const fieldName = event.target.name;
    if (!file) return;

    /* preview handling */
    if (file.type === "application/pdf") {
      setDocs((prev) => ({
        ...prev,
        [fieldName]: URL.createObjectURL(file),
      }));
      setFileType((prev) => ({ ...prev, [fieldName]: file.type }));
    } else {
      const reader = new FileReader();
      reader.onloadend = () => {
        setDocs((prev) => ({
          ...prev,
          [fieldName]: reader.result as string,
        }));
        setFileType((prev) => ({ ...prev, [fieldName]: file.type }));
      };
      reader.readAsDataURL(file);
    }

    try {
      dispatch(updateLoadingDetails({ isLoading: true }));
      dispatch(
        updateErrorDetails({
          title: null,
          displayError: null,
          success: null,
        }),
      );

      const formData = new FormData();
      formData.append("file", file);
      formData.append(
        "metadata",
        JSON.stringify({
          businessId: businessDetails.businessId,
          documentType: fieldName,
          primaryIdentifier: businessIdentifier.priDocumentType === fieldName,
        }),
      );

      const resp = await onBoardingService.addDocuments(formData);

      if (resp.statusCode === 200 || resp.statusCode === 201) {
        dispatch(
          updateDocument([
            {
              documentName: fieldName,
              value: resp.data.documentInfo.docId,
            },
          ]),
        );
      }
    } catch (error) {
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: "Failed to upload document",
          success: false,
        }),
      );
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }
  };

  /* ---------- SUBMIT ---------- */
  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();

    const findPanIndex = documents.findIndex(
      (doc) => doc.documentName == "PAN",
    );
    console.log(findPanIndex);
    if (!isMockMode && findPanIndex == -1) {
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: "Please Upload PAN card.",
          success: false,
        }),
      );
      return;
    }
    dispatch(setCurrentStep(6));
    setActiveStep(6);
  };

  /* ---------- UI (UNCHANGED) ---------- */
  return (
    <form
      onSubmit={submitHandler}
      className="flex flex-col gap-5 bg-[#fff] p-8 flex-1 mx-4 rounded-[10px] mt-28 mb-[130px]"
    >
      <div className="flex-1 flex flex-col px-4 mt-3 self-center w-full">
        <div className="mb-3">
          <span className="block text-base font-semibold">Note</span>
          <span className="block text-sm text-[#8E9196]">
            Please attach all supporting documents below to complete the
            onboarding.
          </span>
        </div>

        <div className="flex flex-col gap-4 w-full">
          {docList.map((doc, index) => (
            <div key={`${doc.fieldName}_${index}`}>
              <span className="block mb-1 text-[15px] font-semibold">
                {doc.label}
                {doc.required && <span className="text-[#ea384c] ml-1">*</span>}
              </span>

              <label
                htmlFor={doc.fieldName}
                className="w-full flex items-center justify-center py-6 px-4 rounded-[12px] bg-[#F3F3F3] hover:bg-[#e1f5fc] transition-colors cursor-pointer border border-dashed border-gray-300 text-[#09A0DC] font-semibold"
              >
                <div className="flex flex-col items-center gap-2">
                  <img
                    src={ADD_LOGO}
                    alt="Select Document"
                    style={{ width: 32, height: 32 }}
                  />
                </div>
              </label>

              <input
                id={doc.fieldName}
                type="file"
                name={doc.fieldName}
                className="hidden"
                onChange={handleFileChange}
                accept="image/*,.pdf"
              />

              {/* IMAGE PREVIEW */}
              {(docs[doc.fieldName] || doc.path) &&
                isImage(fileType[doc.fieldName] || doc.type) && (
                  <div className="mt-2">
                    <img
                      src={docs[doc.fieldName] || doc.path}
                      alt="Preview"
                      className="w-40 h-40 rounded-lg border"
                    />
                  </div>
                )}

              {/* PDF VIEW */}
              {(docs[doc.fieldName] || doc.path) &&
                isPdf(fileType[doc.fieldName] || doc.type) && (
                  <div className="mt-2">
                    <a
                      href={docs[doc.fieldName] || doc.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#09A0DC] font-semibold underline"
                    >
                      View Document
                    </a>
                  </div>
                )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex z-4 fixed bottom-[45px] gap-4 px-5 py-2 self-center bg-[#79D0B7] justify-center w-full">
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="flex-1 text-[#0E7077] border-[#0E7077] bg-transparent"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          size="lg"
          className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
        >
          Review Details
        </Button>
      </div>

      <BBPSNPSTFooter />
    </form>
  );
};

export default OnboardingDocumentDetails;

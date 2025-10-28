import React, { useEffect } from "react";
import PageLayout from "../PageLayout";
import { Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";
import onBoardingService from "@/services/api/onBoardingService";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCurrentStep, updateDocument } from "@/store/slices/onboardingSlice";
import ErrorModal from "@/error/Error";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";
import { ADD_LOGO, DOCUMENT, INVOICE_ICON } from "@/constants/images";

// const docList = [
//   { label: "PAN Card", required: true, fieldName: "panCard" },
//   { label: "Document_ONE_Name", required: false, fieldName: "docOneName" },
//   { label: "Document_TWO_Name", required: false, fieldName: "docTwoName" },
// ];

const OnboardingDocumentDetails = ({
  activeStep,
  setActiveStep,
}: {
  activeStep: number;
  setActiveStep: (step: number) => void;
}) => {
  const [docs, setDocs] = React.useState({
    panCard: "",
    docOneName: "",
    docTwoName: "",
  });
  const [fileType, setFileType] = React.useState({
    panCard: "",
    docOneName: "",
    docTwoName: "",
  });
  const dispatch = useAppDispatch();
  const [displayError, setDisplayError] = React.useState(null);
  // const [base64FileData, setBase64FileData] = React.useState(null);
  const { errorDetails } = useAppSelector((state) => state.error);
  const { businessIdentifier } = useAppSelector((state) => state.onboarding);

  const { businessDetails } = useAppSelector((state) => state.onboarding);

  const { documents } = useAppSelector((state) => state.onboarding);

  console.log(
    "-------------------------------------------------- The docs value is ",
    docs
  );

  useEffect(() => {
    const callThisFunct = async () => {
      for (const docu of documents) {
        const tempResp = await onBoardingService.downloadDocuments(docu.value);
        if (docu.documentName == "PAN") {
          setDocs((prevDocu) => ({
            ...prevDocu,
            panCard: tempResp.data.content,
          }));
          setFileType((preValu) => ({
            ...preValu,
            panCard: tempResp.data.documentName,
          }));
        } else {
          setDocs((prevDocu) => ({
            ...prevDocu,
            [docu.documentName]: tempResp.data.content,
          }));
          setFileType((preValu) => ({
            ...preValu,
            [docu.documentName]: tempResp.data.documentName,
          }));
        }
      }
    };
    // callThisFunct();
  }, []);

  console.log(
    "------------------------------------------------ The value in documents is ",
    documents
  );

  const docList = [
    { label: "PAN Card", required: true, fieldName: "panCard" },
    {
      label: businessIdentifier.priDocumentType,
      required: false,
      fieldName: businessIdentifier.priDocumentType,
    },
    {
      label: businessIdentifier.othDocumentType,
      required: false,
      fieldName: businessIdentifier.othDocumentType,
    },
  ];

  // if (errorDetails.displayError) {
  //     setTimeout(() => {
  //       dispatch(
  //         updateErrorDetails({ title: null, displayError: null, success: null })
  //       );
  //     }, 5000);
  //   }

  console.log("---------------------------------running2");

  const handleFileChange = async (event) => {
    dispatch(updateLoadingDetails({ isLoading: true }));
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        // setBase64FileData(reader.result);
        setDocs((preValu) => ({
          ...preValu,
          [event.target.name]: reader.result,
        }));
        setFileType((preValu) => ({
          ...preValu,
          [event.target.name]: event.target.value,
        }));
        console.log(event.target.value);
        console.log(reader.result);
      };
      reader.readAsDataURL(file);

      try {
        // setDisplayError(null);
        dispatch(updateLoadingDetails({ isLoading: true }));
        updateErrorDetails({ title: null, displayError: null, success: null });
        // const res = await onBoardingService.addDocuments({
        //   documentInfoReqList: Object.keys(docs).map((key) => ({
        //     // if(docs[key]){
        //     documentType: fileType[key].endsWith(".png")
        //       ? "png"
        //       : fileType[key].endsWith(".jpg")
        //       ? "jpg"
        //       : "pdf",
        //     documentFile: docs[key],
        //     // }
        //   })),
        // });
        const formData = new FormData();
        formData.append("file", event.target.files[0]);
        const tempObj = {
          // businessId: businessDetails.businessId,
          businessId: "BUSA5078CC9132B64F61847143AFE271DD8A",
          // DocumentType: event.target.name,
          documentType:
            event.target.name == "panCard" ? "PAN" : event.target.name,
          primaryIdentifier:
            businessIdentifier.priDocumentType == event.target.name
              ? true
              : false,
        };

        const stringifiedTempObj = JSON.stringify(tempObj);
        formData.append("metadata", stringifiedTempObj);

        const resp = await onBoardingService.addDocuments(formData);

        if (resp.data) {
          dispatch(
            updateDocument([
              {
                documentName: resp.data.documentInfo.docType,
                value: resp.data.documentInfo.docId,
                // value: "some value",
              },
            ])
          );
        }

        console.log(
          "--------------------------------------------------- The value 1 is ",
          resp.data.data.documentInfo.docId
        );
        console.log(
          "--------------------------------------------------- The value 2 is ",
          resp.data.data.documentInfo.docType
        );
      } catch (error) {
        console.log(
          "---------------------%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%",
          error
        );
        // setDisplayError(error);
        updateErrorDetails({
          title: "Error",
          displayError: error,
          success: false,
        });
        return;
      } finally {
        dispatch(updateLoadingDetails({ isLoading: false }));
      }
    }
  };

  // FIXME:
  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("---------------------------------running");
    console.log("--------------------------------the image", docs.panCard);
    // try {
    //   // setDisplayError(null);
    //   dispatch(updateLoadingDetails({ isLoading: true }));
    //   updateErrorDetails({ title: null, displayError: null, success: null });
    //   const res = await onBoardingService.addDocuments({
    //     documentInfoReqList: Object.keys(docs).map((key) => ({
    //       // if(docs[key]){
    //       documentType: fileType[key].endsWith(".png")
    //         ? "png"
    //         : fileType[key].endsWith(".jpg")
    //         ? "jpg"
    //         : "pdf",
    //       documentFile: docs[key],
    //       // }
    //     })),
    //   });
    // } catch (error) {
    //   console.log(
    //     "---------------------%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%",
    //     error
    //   );
    //   // setDisplayError(error);
    //   updateErrorDetails({
    //     title: "Error",
    //     displayError: error,
    //     success: false,
    //   });
    //   return;
    // } finally {
    //   dispatch(updateLoadingDetails({ isLoading: false }));
    // }

    dispatch(setCurrentStep(6));
    setActiveStep(6);
  };

  // const handleClearError = () => {
  //   setDisplayError(null);
  // };

  return (
    <form
      onSubmit={submitHandler}
      className="flex flex-col gap-5 bg-[#fff] p-8 flex-1 mx-4 rounded-[10px]  mt-28 mb-[130px]"
    >
      {/* <ErrorModal
        title="Error"
        errorMessage={displayError}
        open={displayError ? true : false}
        clearError={handleClearError}
      ></ErrorModal> */}
      <div className="flex-1 flex flex-col px-4 mt-3 self-center w-full">
        <div className="mb-3">
          <span className="block text-base font-semibold">Note</span>
          <span className="block text-sm text-[#8E9196]">
            Please attach all supporting documents below to complete the
            onboarding.
          </span>
        </div>
        <form className="flex flex-col gap-4 w-full">
          {docList.map((doc, idx) => (
            <div key={doc.label}>
              <span className="block mb-1 text-[15px] font-semibold">
                {doc.label}
                {doc.required && <span className="text-[#ea384c] ml-1">*</span>}
              </span>

              <label
                htmlFor={doc.fieldName}
                className="w-full flex items-center justify-center py-6 px-4 rounded-[12px] bg-[#F3F3F3] hover:bg-[#e1f5fc] transition-colors cursor-pointer border border-dashed border-gray-300 text-[#09A0DC] font-semibold"
              >
                {docs[doc.fieldName] ? (
                  <div className="flex flex-col items-center gap-2">
                    <img
                      src={DOCUMENT}
                      alt="Select Document"
                      style={{ width: 32, height: 32 }}
                    />
                    <span className="text-gray-700 text-sm truncate max-w-[250px]">
                      {docs[doc.fieldName].name || "Uploaded File"}
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2">
                    <img
                      src={ADD_LOGO}
                      alt="Select Document"
                      style={{ width: 32, height: 32 }}
                    />
                  </div>
                )}
              </label>

              <input
                id={doc.fieldName}
                type="file"
                name={doc.fieldName}
                className="hidden"
                onChange={handleFileChange}
                accept="image/*,.pdf"
              />

              {docs[doc.fieldName] &&
                (fileType[doc.fieldName].endsWith(".png") ||
                  fileType[doc.fieldName].endsWith(".jpg")) && (
                  <div className="mt-2">
                    <img
                      src={docs[doc.fieldName]}
                      alt="Preview"
                      className="w-40 rounded-lg border"
                    />
                  </div>
                )}
            </div>
          ))}
        </form>
      </div>
      {/* Actions */}
      {/* <div className="flex gap-4 mt-10 px-4 mb-6 max-w-md self-center w-full"> */}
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
          // disabled={docs.panCard ? false : true}
        >
          Review Details
        </Button>
      </div>
      <BBPSNPSTFooter />
    </form>
  );
};

export default OnboardingDocumentDetails;

import React from "react";
import PageLayout from "../PageLayout";
import { Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";
import onBoardingService from "@/services/api/onBoardingService";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCurrentStep } from "@/store/slices/onboardingSlice";
import ErrorModal from "@/error/Error";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";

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
  const {businessIdentifier} = useAppSelector((state) => state.onboarding)

  const docList = [
  { label: "PAN Card", required: true, fieldName: "panCard" },
  { label: businessIdentifier.priDocumentType, required: false, fieldName: businessIdentifier.priDocumentType },
  { label: businessIdentifier.othDocumentType, required: false, fieldName:  businessIdentifier.othDocumentType },
];

  // if (errorDetails.displayError) {
  //     setTimeout(() => {
  //       dispatch(
  //         updateErrorDetails({ title: null, displayError: null, success: null })
  //       );
  //     }, 5000);
  //   }

  console.log('---------------------------------running2')

  const handleFileChange = (event) => {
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
        console.log(reader.result)
      };
      reader.readAsDataURL(file);
    }
  };

  // FIXME:
  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('---------------------------------running')
    console.log('--------------------------------the image',docs.panCard)
    try {
      // setDisplayError(null);
      dispatch(updateLoadingDetails({isLoading: true}))
      updateErrorDetails({ title: null, displayError: null, success: null })
      const res = await onBoardingService.addDocuments({
        documentInfoReqList: Object.keys(docs).map((key) => ({
          // if(docs[key]){
          documentType: fileType[key].endsWith(".png")
            ? "png"
            : fileType[key].endsWith(".jpg")
            ? "jpg"
            : "pdf",
          documentFile: docs[key],
          // }
        })),
      });
    } catch (error) {
      console.log(
        "---------------------%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%",
        error
      );
      // setDisplayError(error);
      updateErrorDetails({ title: 'Error', displayError: error, success: false })
      return;
    } finally{
      dispatch(updateLoadingDetails({isLoading: false}))
    }

    dispatch(setCurrentStep(6));
    setActiveStep(6);
  };

  // const handleClearError = () => {
  //   setDisplayError(null);
  // };

  return (
    <form onSubmit={submitHandler} className="mt-24">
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
              <input
                type="file"
                name={doc.fieldName}
                className="w-full flex items-center py-4 px-4 rounded-[12px] bg-[#F3F3F3] text-[#09A0DC] font-semibold justify-center gap-2 hover:bg-[#e1f5fc] border-none outline-none transition-colors"
                style={{ border: "none" }}
                onChange={handleFileChange}
                accept="image/*,.pdf"
                // onClick for file picker could be added later
              >
                {/* <Paperclip className="w-6 h-6" />
                Attach Document */}
              </input>
              {docs[doc.fieldName] &&
                (fileType[doc.fieldName].endsWith(".png") ||
                  fileType[doc.fieldName].endsWith(".jpg")) && (
                  <div>
                    <p>Base64 Encoded File:</p>
                    <img src={docs[doc.fieldName]} />
                  </div>
                )}
            </div>
          ))}
        </form>
      </div>
      {/* Actions */}
      {/* <div className="flex gap-4 mt-10 px-4 mb-6 max-w-md self-center w-full"> */}
      <div className="flex z-4 fixed bottom-0 gap-4 px-5 py-2 self-center bg-white border border-white justify-center w-full">
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="flex-1 text-[#222] border-[#e1e1e1] bg-[#fff]"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          size="lg"
          className="flex-1 bg-[#09A0DC] hover:bg-[#1eaedb] text-white font-semibold"
          disabled={docs.panCard ? false : true}
        >
          Review Details
        </Button>
      </div>
    </form>
  );
};

export default OnboardingDocumentDetails;

import onBoardingService from "@/services/api/onBoardingService";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCurrentStep } from "@/store/slices/onboardingSlice";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
// import { Document, Page } from "react-pdf";
import ErrorModal from "@/error/Error";
import ValidationErrorModal from "@/error/ValidationError";
import { useNavigate } from "react-router-dom";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { title } from "process";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { Input } from "antd";
import DownloadFile from "@/utils/DownloadFile";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";

const ReviewDetails = ({
  activeStep,
  setActiveStep,
}: {
  activeStep: number;
  setActiveStep: (step: number) => void;
}) => {
  const { mobileNumber, deviceId } = useAppSelector((state) => state.auth);
  const [reviewDetails, setReviewDetails] = useState(null);
  const [displayError, setDisplayError] = useState(null);
  const intervelRef = useRef(null);
  const [displayErrorModal, setDisplayErrorModal] = useState(null);
  const [count, setCount] = useState(0);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { errorDetails } = useAppSelector((state) => state.error);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  if (reviewDetails != null) {
    console.log(
      "----------------------------------------------- The Review Details Are ",
      reviewDetails
    );

    console.log(
      "----------------------------------------------- The Review Details Length Are ",
      reviewDetails.data.pan.businesses[0].documents.length
    );
  }

  if (count >= 10) {
    setCount(0);
    clearInterval(intervelRef.current);
    dispatch(updateLoadingDetails({ isLoading: false }));
    // setDisplayErrorModal("error");
    dispatch(
      updateErrorDetails({
        title: "Error",
        displayError: "Sorry unable to save your data",
        success: false,
      })
    );
  }

  if (errorDetails.displayError) {
    if (errorDetails.title == "Success") {
      dispatch(updateLoadingDetails({ isLoading: false }));
      navigate("/dashboard");
    }
  }

  useEffect(() => {
    async function getDetails() {
      try {
        dispatch(updateLoadingDetails({ isLoading: true }));
        let deatils = await onBoardingService
          .getReviewDetails
          //   {
          //   mobileNumber: "9876453212",
          //   deviceId: "device456",
          //   appName: "App",
          //   contactDetails: [
          //     {
          //       contactType: "MOBILE",
          //       countryCode: "+91",
          //       phoneNumber: "9876453212",
          //       email: "anmol@example.com",
          //       primaryContact: true,
          //     },
          //   ],
          // }
          ();
        //   if (deatils.addressLine1 !== "") {
        //     console.log("---------------------------running");
        //     setNotShowSubm(false);
        //   }
        // setData(data)
        //   if (deatils) {
        //     setFormVals({
        //       addressType: deatils.addressType || "",
        //       addressLine1: deatils.addressLine1 || "",
        //       addressLine2: deatils.addressLine2 || "",
        //       city: deatils.city || "",
        //       state: deatils.state || "",
        //       country: deatils.country || "India",
        //       pincode: deatils.pincode || "",
        //     });
        //   }

        // setReviewDetails(deatils);

        deatils = structuredClone(deatils);

        for (const docu in deatils.data.pan.businesses[0].documents) {
          const tempResp = await onBoardingService.downloadDocuments(
            deatils.data.pan.businesses[0].documents[docu].value
          );
          // if (
          //   deatils.data.pan.businesses[0].documents[docu].documentName ==
          //   "PAN"
          // ) {
          // setDocs((prevDocu) => ({
          //   ...prevDocu,
          //   panCard: tempResp.data.content,
          // }));
          // setFileType((preValu) => ({
          //   ...preValu,
          //   panCard: tempResp.data.documentName,
          // }));
          // FIXME:
          // deatils.data.pan.businesses[0].documents[docu]["content"] =
          //   tempResp.data.content;

          // deatils.data.pan.businesses[0].documents[docu]["fileName"] =
          //   tempResp.data.documentName;
          // tempResp.data.content;
          // } else {
          //   setDocs((prevDocu) => ({
          //     ...prevDocu,
          //     [docu.documentName]: tempResp.data.content,
          //   }));
          //   setFileType((preValu) => ({
          //     ...preValu,
          //     [docu.documentName]: tempResp.data.documentName,
          //   }));
          // }
        }
        setReviewDetails(deatils);
        console.log(deatils);
      } catch (error) {
        // setDisplayError(error);
        console.log(error);
        dispatch(
          updateErrorDetails({
            title: "Error",
            displayError: error.message,
            success: false,
          })
        );
        return;
      } finally {
        dispatch(updateLoadingDetails({ isLoading: false }));
      }
    }
    getDetails();
  }, []);

  const handleSaveChanges = async () => {
    setIsSheetOpen(false);
    try {
      // setDisplayError(null);
      dispatch(updateLoadingDetails({ isLoading: true }));
      dispatch(
        updateErrorDetails({ title: null, displayError: null, success: null })
      );
      const res = await onBoardingService.SubmitReviewDetails();
      const requestId = res.requestId;
      // let isSuccessReceived = false;
      intervelRef.current = setInterval(async () => {
        try {
          const response = await onBoardingService.equiryStatus(requestId);
          if (response.message == "SUCCESS") {
            // setDisplayErrorModal("success");
            dispatch(
              updateErrorDetails({
                title: "Success",
                displayError: "Onboarding process completed",
                success: true,
              })
            );
            clearInterval(intervelRef.current);
            setCount(0);
            // dispatch(updateLoadingDetails({isLoading: false}))
          }
        } catch (error) {
          console.log(error);
        } finally {
          console.log(
            "----------------------running-------------------------running--------------------------"
          );
          setCount((preValu) => preValu + 1);
          // dispatch(updateLoadingDetails({isLoading: false}))
        }
      }, 2000);
    } catch (error) {
      console.log(
        "---------------------%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%",
        error
      );
      // setDisplayError(error);
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: error.message,
          success: false,
        })
      );
      return;
    } finally {
      // dispatch(updateLoadingDetails({isLoading: false}))
    }
  };

  const handleClearError = () => {
    dispatch(
      updateErrorDetails({ title: null, displayError: null, success: null })
    );
  };

  const submitHandler = () => {
    setIsSheetOpen(true);
  };

  const handleCancel = () => {
    setIsSheetOpen(false);
  };

  // const handleClearModalError = () => {
  //   setDisplayErrorModal(null)
  // }

  if (reviewDetails !== null) {
    return (
      <>
        <div className="flex flex-col gap-5 bg-[#fff] p-6 flex-1 mx-4 rounded-[10px]  mt-28 mb-[130px]">
          {/* <ValidationErrorModal
            title={displayErrorModal == "success" ? "Success" : "Error"}
            errorMessage={displayErrorModal == "success" ? 'Onboarding process completed' : 'Sorry unable to save your data'}
            open={displayErrorModal ? true : false}
            clearError={handleClearModalError}
            success={displayErrorModal == "success" ? true : false}
          /> */}
          {/* <ValidationErrorModal
            title="Error"
            errorMessage={displayError}
            open={displayError ? true : false}
            clearError={handleClearError}
            success={false}
          ></ValidationErrorModal> */}
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              {/* <button className="text-[var(--color-error)] text-sm font-bold">
                    Cancel
                  </button> */}
            </SheetTrigger>
            <SheetContent side="bottom" className="h-auto rounded-t-[16px]">
              <SheetHeader className="text-center pb-4">
                <SheetTitle className="text-left font-medium text-gray-700">
                  Are you sure want to submit the form?
                </SheetTitle>
              </SheetHeader>
              {/* <Input
                    className="bg-[#F3F3F3] h-[100px] rounded-[12px] mb-4 text-[#222]"
                  />                   */}
              <div className="flex flex-row gap-3 pb-6">
                <Button
                  onClick={handleCancel}
                  className="bg-[#0E7077] text-white hover:bg-[#0E7077]/90 rounded-[12px] h-12 w-full"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveChanges}
                  variant="outline"
                  className="bg-gray-200 text-[#0E7077] border-[#0E7077] hover:bg-gray-300  rounded-[12px] h-12 w-full"
                >
                  Save Changes
                </Button>
              </div>
            </SheetContent>
          </Sheet>
          <h2 className="text-[18px] font-bold mb-0 text-[#0E7077]">
            Business Details
          </h2>
          <hr className="mb-0"></hr>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">
              Legal Business Name:{" "}
            </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].legalBusinessName}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold inline">
              Brand Name:{" "}
            </span>
            <span className="text-[15px] inline">
              {reviewDetails.data.pan.businesses[0].brandName}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold inline">
              Contact Number:{" "}
            </span>
            <span className="text-[15px] inline">
              {reviewDetails.data.pan.businesses[0].contactNumber}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold inline">
              Business Type:{" "}
            </span>
            <span className="text-[15px] inline">
              {reviewDetails.data.pan.businesses[0].businessType}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold inline">
              Line of Business:{" "}
            </span>
            <span className="text-[15px] inline">
              {reviewDetails.data.pan.businesses[0].lineOfBusiness}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold inline">B2B Id: </span>
            <span className="text-[15px] inline">
              {reviewDetails.data.pan.businesses[0].b2BIds[0].b2bId}
            </span>
          </p>
          <hr />
          <h2 className="text-[18px] font-bold mb-0 text-[#0E7077]">
            Legal Entity Identifier
          </h2>
          <hr className="mb-2"></hr>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">PAN: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.panNumber}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Name as per PAN: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.registeredName}
            </span>
          </p>
          <hr />
          <h2 className="text-[18px] font-bold mb-0 text-[#0E7077]">
            Primary Entity Identifier
          </h2>
          <hr />
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Document Type: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].identifiers[0]?.documentName}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Document Id: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].identifiers[0]?.documentId}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">
              Name as per Document:{" "}
            </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].identifiers[0]?.documentName}
            </span>
          </p>
          <hr />
          <h2 className="text-[18px] font-bold mb-0 text-[#0E7077]">
            Other Entity Identifier
          </h2>
          <hr className="mb-2"></hr>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Document Type: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].identifiers[0]?.documentName}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Document Id: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].identifiers[0]?.documentId}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">
              Name as per Document:{" "}
            </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].identifiers[0]?.documentName}
            </span>
          </p>
          <hr />
          <h2 className="text-[18px] font-bold mb-0 text-[#0E7077]">Address</h2>
          <hr className="mb-2"></hr>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Address Type: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].address.addressType}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Address Line 1: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].address.addressLine1}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Address Line 2: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].address.addressLine2}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">City: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].address.city}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">State: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].address.state}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Country: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].address.country}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Pin Code: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].address.pincode}
            </span>
          </p>
          <hr />
          <h2 className="text-[18px] font-bold mb-0 text-[#0E7077]">Bank Account Details</h2>
          <hr className="mb-2"></hr>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Business VPA: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].bankAccounts[0].businessVpa}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Account Type: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].bankAccounts[0].accountType}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">IFSC: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].bankAccounts[0].ifsc}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Account Number: </span>
            <span className="text-[15px]">
              {
                reviewDetails.data.pan.businesses[0].bankAccounts[0]
                  .accountNumber
              }
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">
              Beneficiary Name:{" "}
            </span>
            <span className="text-[15px]">
              {
                reviewDetails.data.pan.businesses[0].bankAccounts[0]
                  .beneficiaryName
              }
            </span>
          </p>
          <hr />
          <h2 className="text-[18px] font-bold mb-0 text-[#0E7077]">Other Details</h2>
          <hr className="mb-2"></hr>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">
              Alternate Contact:{" "}
            </span>
            <span className="text-[15px]">
              {reviewDetails.data.alternateMobile}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">
              Primary Email Id:{" "}
            </span>
            <span className="text-[15px]">
              {reviewDetails.data.primaryEmail}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">CIN: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].cin}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">DIN: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0].din}
            </span>
          </p>
          <hr />
          <h2 className="text-[18px] font-bold mb-0 text-[#0E7077]">Documents</h2>
          <hr className="mb-2"></hr>
          
          <p className="flex justify-between mb-2">
            <span className="block text-[15px] font-semibold">PAN Card</span>
           
            {
              <DownloadFile
                base64Data={
                  reviewDetails.data.pan.businesses[0].documents[0].content
                }
                fileName={
                  reviewDetails.data.pan.businesses[0].documents[0].fileName
                }
              />
            }
          </p>
          {reviewDetails.data.pan.businesses[0].documents.length >= 2 && (
            <p className="flex justify-between">
              {reviewDetails.data.pan.businesses[0].documents.length >= 2 && (
                <span className="block text-[15px] font-semibold">
                  {
                    reviewDetails.data.pan.businesses[0].documents[1]
                      .documentName
                  }
                </span>
              )}
              {reviewDetails.data.pan.businesses[0].documents[1] && (
               
                <DownloadFile
                  base64Data={
                    reviewDetails.data.pan.businesses[0].documents[1].content
                  }
                  fileName={
                    reviewDetails.data.pan.businesses[0].documents[1].fileName
                  }
                />
              )}
              {reviewDetails.data.pan.businesses[0].documents[1] ==
                undefined && <p>No file uploaded</p>}
            </p>
          )}
          {reviewDetails.data.pan.businesses[0].documents.length >= 3 && (
            <p className="flex justify-between">
              {reviewDetails.data.pan.businesses[0].documents.length >= 3 && (
                <span className="block text-[15px] font-semibold">
                  {
                    reviewDetails.data.pan.businesses[0].documents[2]
                      .documentName
                  }
                </span>
              )}
              {reviewDetails.data.pan.businesses[0].documents[2] && (
               

                <DownloadFile
                  base64Data={
                    reviewDetails.data.pan.businesses[0].documents[2].content
                  }
                  fileName={
                    reviewDetails.data.pan.businesses[0].documents[2].fileName
                  }
                />
              )}
              {reviewDetails.data.pan.businesses[0].documents[2] ==
                undefined && <p>No file uploaded</p>}
            </p>
          )}
          <div className="flex z-4 pb-2 fixed bottom-[45px] self-center bg-[#79D0B7] justify-center w-full">
            <Button
              type="submit"
              className="bg-[#0E7077] hover:bg-[#0E7077] text-white w-[90%] mt-4 py-6 rounded-[8px]"
              onClick={submitHandler}
            >
              Submit
            </Button>
          </div>
          <BBPSNPSTFooter />
        </div>
      </>
    );
  } else {
    return (
      <ValidationErrorModal
        title="Error"
        errorMessage={errorDetails.displayError}
        open={errorDetails.displayError ? true : false}
        clearError={handleClearError}
        success={false}
      ></ValidationErrorModal>
    );
  }
};

export default ReviewDetails;

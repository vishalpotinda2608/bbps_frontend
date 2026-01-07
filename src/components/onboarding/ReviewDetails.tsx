import onBoardingService from "@/services/api/onBoardingService";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import ValidationErrorModal from "@/error/ValidationError";
import { useNavigate } from "react-router-dom";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import DownloadFile from "@/utils/DownloadFile";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";
import BusinessForm from "./reviewForms/BusinessForm";
import { Edit, Pencil, Search } from "lucide-react";
import { BusinessDetails } from "@/models/Onboarding.model";

const ReviewDetails = ({
  activeStep,
  setActiveStep,
}: {
  activeStep: number;
  setActiveStep: (step: number) => void;
}) => {
  const [reviewDetails, setReviewDetails] = useState(null);
  const intervelRef = useRef(null);
  const [count, setCount] = useState(0);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { errorDetails } = useAppSelector((state) => state.error);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [error, setError] = useState([]);
  const [isEdit, setIsEdit] = useState(true);
  const [updatedBusinessForm, setUpdatedBusinessForm] = useState<BusinessDetails>({
    businessId: "",
    legalBusinessName: "",
    brandName: "",
    contactNumber: "",
    businessType: "",
    lineOfBusiness: "",
    b2BIds: [
      {
        b2bId: "",
        b2bIdType: "PUBLIC",
        defaultB2bId: true,
      },
    ],
  });

  if (count >= 10) {
    setCount(0);
    clearInterval(intervelRef.current);
    dispatch(updateLoadingDetails({ isLoading: false }));
    dispatch(
      updateErrorDetails({
        title: "Error",
        displayError: "Sorry unable to save your data",
        success: false,
      })
    );
  }

  useEffect(() => {
    async function getDetails() {
      try {
        dispatch(updateLoadingDetails({ isLoading: true }));
        let deatils = await onBoardingService.getReviewDetails();

        deatils = structuredClone(deatils);

        for (const docu in deatils.data.pan.businesses[0].documents) {
          const tempResp = await onBoardingService.downloadDocuments(
            deatils.data.pan.businesses[0].documents[docu].value
          );
        }

        console.log(deatils);
        setReviewDetails(deatils);
        patchReviewwDetails(deatils);
      } catch (error) {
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

  const patchReviewwDetails = (details) => {
    patchBusinessDetails(details.data.pan.businesses);
  };

  const patchBusinessDetails = (details) => {
    console.log(details[0]);
    const business = details[0];
    const businessObj:BusinessDetails= {
      businessId: business.businessId,
      legalBusinessName: business.legalBusinessName,
      brandName: business.brandName,
      contactNumber: business.contactNumber,
      businessType: business.businessType,
      lineOfBusiness: business.lineOfBusiness,
      b2BIds: [
        {
          b2bId: business.b2BIds[0].b2bId,
          b2bIdType: "PUBLIC",
          defaultB2bId: true,
        },
      ],
    };
    console.log(businessObj)
    setUpdatedBusinessForm(businessObj);
  };

  const handleSaveChanges = async () => {
    try {
      dispatch(updateLoadingDetails({ isLoading: true }));
      const res = await onBoardingService.SubmitReviewDetails();
      const requestId = res?.requestId;

      if (!requestId) {
        dispatch(
          updateErrorDetails({
            title: "Failed",
            displayError: "Request ID not received",
            success: false,
          })
        );
        return;
      }

      let attempts = 0;
      const maxAttempts = 10;

      intervelRef.current = setInterval(async () => {
        attempts++;

        try {
          const response = await onBoardingService.equiryStatus(requestId);
          const status = response?.message;

          console.log("Polling onboarding status:", attempts, status);

          // ✅ SUCCESS
          if (status === "SUCCESS") {
            clearInterval(intervelRef.current);
            setCount(0);

            dispatch(
              updateErrorDetails({
                title: "Success",
                displayError: "Onboarding process completed",
                success: true,
              })
            );

            navigate("/dashboard");
          }

          // ❌ FAILED
          if (status === "FAILED") {
            clearInterval(intervelRef.current);

            dispatch(
              updateErrorDetails({
                title: "Failed",
                displayError: "Onboarding process failed",
                success: false,
              })
            );
          }

          // ⏰ TIMEOUT
          if (attempts >= maxAttempts) {
            clearInterval(intervelRef.current);

            dispatch(
              updateErrorDetails({
                title: "In Progress",
                displayError:
                  "Onboarding is taking longer than expected. Please check later.",
                success: false,
              })
            );
          }
        } catch (error) {
          console.error("Polling error:", error);
        } finally {
          dispatch(updateLoadingDetails({ isLoading: false }));
        }
      }, 2000);
    } catch (error) {
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: error?.message || "Something went wrong",
          success: false,
        })
      );
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
      setIsSheetOpen(false);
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

  /*Business Details*/
  const handleBusinessFormChange = (data) => {
    setUpdatedBusinessForm((prev) => ({ ...prev, ...data }));
  };

  const onUpdateHandler = () => {
    onBoardingService.updateBusinessDetails(updatedBusinessForm)
  };

  if (reviewDetails !== null) {
    return (
      <>
        <div className="flex flex-col gap-5 bg-[#fff] p-6 flex-1 mx-4 rounded-[10px]  mt-28 mb-[130px]">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild></SheetTrigger>
            <SheetContent side="bottom" className="h-auto rounded-t-[16px]">
              <SheetHeader className="text-center pb-4">
                <SheetTitle className="text-left font-medium text-gray-700">
                  Are you sure want to submit the form?
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-row gap-3 pb-6">
                <Button
                  onClick={handleCancel}
                  variant="outline"
                  className="bg-gray-200 text-[#0E7077] border-[#0E7077] hover:bg-gray-300  rounded-[12px] h-12 w-full"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveChanges}
                  className="bg-[#0E7077] text-white hover:bg-[#0E7077]/90 rounded-[12px] h-12 w-full"
                >
                  Submit
                </Button>
              </div>
            </SheetContent>
          </Sheet>
          <div className="flex justify-between items-center">
            <h2 className="text-[18px] font-bold mb-0 ">Business Details</h2>
            <div className="flex-grow mx-4 h-[1px] bg-gray-300" />
            <div className="text-[18px] flex font-bold mb-0 text-[#0E7077]">
              <p>Step</p>{" "}
              <div className="bg-[#0E7077] w-6 h-6 ml-2  flex items-center justify-center text-[#fff] rounded-full">
                <span>1</span>
              </div>
            </div>
          </div>
          <BusinessForm
            business={updatedBusinessForm}
            isEdit={isEdit}
            onChange={handleBusinessFormChange}
          />

          <hr />

          <div className="flex justify-between items-center">
            <h2 className="text-[18px] font-bold mb-0 ">Business Identifier</h2>
            <div className="flex-grow mx-4 h-[1px] bg-gray-300" />
            <div className="text-[18px] flex font-bold mb-0 text-[#0E7077]">
              <p>Step</p>{" "}
              <div className="bg-[#0E7077] w-6 h-6 ml-2  flex items-center justify-center text-[#fff] rounded-full">
                <span>2</span>
              </div>
            </div>
          </div>
          <h3 className="text-[18px] font-bold mb-0 text-[#0E7077]">
            Primary Entity Identifier
          </h3>
          <hr />
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Document Type: </span>
            <span className="text-[15px]">
              {
                reviewDetails.data.pan.businesses[0].identifiers[0]
                  ?.documentName
              }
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
              {
                reviewDetails.data.pan.businesses[0].identifiers[0]
                  ?.documentName
              }
            </span>
          </p>
          <hr />
          <h3 className="text-[18px] font-bold mb-0 text-[#0E7077]">
            Other Entity Identifier
          </h3>
          <hr className="mb-2"></hr>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Document Type: </span>
            <span className="text-[15px]">
              {
                reviewDetails.data.pan.businesses[0].identifiers[0]
                  ?.documentName
              }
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
              {
                reviewDetails.data.pan.businesses[0].identifiers[0]
                  ?.documentName
              }
            </span>
          </p>
          <hr />
          <div className="flex justify-between items-center">
            <h2 className="text-[18px] font-bold mb-0 ">Address</h2>
            <div className="flex-grow mx-4 h-[1px] bg-gray-300" />
            <div className="text-[18px] flex font-bold mb-0 text-[#0E7077]">
              <p>Step</p>{" "}
              <div className="bg-[#0E7077] w-6 h-6 ml-2  flex items-center justify-center text-[#fff] rounded-full">
                <span>3</span>
              </div>
            </div>
          </div>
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

          <div className="flex justify-between items-center">
            <h2 className="text-[18px] font-bold mb-0 ">
              Bank Account Details
            </h2>
            <div className="flex-grow mx-4 h-[1px] bg-gray-300" />
            <div className="text-[18px] flex font-bold mb-0 text-[#0E7077]">
              <p>Step</p>{" "}
              <div className="bg-[#0E7077] w-6 h-6 ml-2  flex items-center justify-center text-[#fff] rounded-full">
                <span>4</span>
              </div>
            </div>
          </div>
          <hr className="mb-2"></hr>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Business VPA: </span>
            <span className="text-[15px]">
              {
                reviewDetails.data.pan.businesses[0]?.bankAccounts[0]
                  ?.businessVpa
              }
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Account Type: </span>
            <span className="text-[15px]">
              {
                reviewDetails.data.pan.businesses[0]?.bankAccounts[0]
                  ?.accountType
              }
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">IFSC: </span>
            <span className="text-[15px]">
              {reviewDetails.data.pan.businesses[0]?.bankAccounts[0]?.ifsc}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">Account Number: </span>
            <span className="text-[15px]">
              {
                reviewDetails.data.pan.businesses[0]?.bankAccounts[0]
                  ?.accountNumber
              }
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">
              Beneficiary Name:{" "}
            </span>
            <span className="text-[15px]">
              {
                reviewDetails.data.pan.businesses[0]?.bankAccounts[0]
                  ?.beneficiaryName
              }
            </span>
          </p>
          <hr />

          <div className="flex justify-between items-center">
            <h2 className="text-[18px] font-bold mb-0 ">Other Details</h2>
            <div className="flex-grow mx-4 h-[1px] bg-gray-300" />
            <div className="text-[18px] flex font-bold mb-0 text-[#0E7077]">
              <p>Step</p>{" "}
              <div className="bg-[#0E7077] w-6 h-6 ml-2  flex items-center justify-center text-[#fff] rounded-full">
                <span>5</span>
              </div>
            </div>
          </div>

          <hr className="mb-2"></hr>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">
              Alternate Contact:{" "}
            </span>
            <span className="text-[15px]">
              {
                reviewDetails?.data?.pan?.businesses[0]?.otherDetails[0]
                  ?.alternateContact
              }
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">
              Primary Email Id:{" "}
            </span>
            <span className="text-[15px]">
              {
                reviewDetails?.data?.pan?.businesses[0]?.otherDetails[0]
                  ?.alternateEmail
              }
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">CIN: </span>
            <span className="text-[15px]">
              {reviewDetails?.data?.pan?.businesses[0]?.otherDetails[0]?.cin}
            </span>
          </p>
          <p className="mb-[-10px]">
            <span className="text-[15px] font-semibold">DIN: </span>
            <span className="text-[15px]">
              {reviewDetails?.data?.pan?.businesses[0]?.otherDetails[0]?.din}
            </span>
          </p>
          <hr />
          <div className="flex justify-between items-center">
            <h2 className="text-[18px] font-bold mb-0 ">Documents</h2>
            <div className="flex-grow mx-4 h-[1px] bg-gray-300" />
            <div className="text-[18px] flex font-bold mb-0 text-[#0E7077]">
              <p>Step</p>{" "}
              <div className="bg-[#0E7077] w-6 h-6 ml-2  flex items-center justify-center text-[#fff] rounded-full">
                <span>6</span>
              </div>
            </div>
          </div>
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
          {isEdit && (
            <div className="flex z-4 pb-2 fixed bottom-[45px] self-center bg-[#79D0B7] justify-center w-full">
              <Button
                type="submit"
                className="bg-[#0E7077] hover:bg-[#0E7077] text-white w-[90%] mt-4 py-6 rounded-[8px]"
                onClick={submitHandler}
              >
                Submit
              </Button>
            </div>
          )}

          {!isEdit && (
            <div className="flex z-4 fixed bottom-[45px] gap-4 px-5 py-2 self-center bg-[#79D0B7] justify-center w-full">
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="flex-1 text-[#0E7077] border-[#0E7077] bg-transparent hover:bg-transparent"
                onClick={() => setIsEdit(!isEdit)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                size="lg"
                className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
                onClick={onUpdateHandler}
              >
                Update
              </Button>
            </div>
          )}

          <BBPSNPSTFooter />

          {isEdit && (
            <Button
              className="fixed bottom-[120px] right-6 rounded-full h-12 w-12 bg-[#0E7077]"
              onClick={() => setIsEdit(!isEdit)}
            >
              <Pencil />
            </Button>
          )}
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

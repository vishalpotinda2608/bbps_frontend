import onBoardingService from "@/services/onBoardingService";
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
import { CloudLightning, Edit, Pencil, Search } from "lucide-react";
import { BusinessDetails } from "@/models/Onboarding.model";
import BusinessIdentifierForm from "./reviewForms/BusinessIdentifierForm";
import AddressForm, { AddressFormData } from "./reviewForms/AddressForm";
import BankAccountForm, {
  BankAccountFormData,
} from "./reviewForms/BankAccountForm";
import OtherDetailsForm, {
  OtherDetailsFormData,
} from "./reviewForms/OtherDetailsForm";

type ErrorSource = "ADDRESS" | "BUSINESS" | "BANK" | "OTHERS";

type ErrorsState = {
  addressError: string[];
  businessError: string[];
  bankError: string[];
  otherError:string[]
};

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
  const [isEdit, setIsEdit] = useState(true);
  const [isError, setIsError] = useState(false);
  const [errors, setErrors] = useState<ErrorsState>({
    addressError: [],
    businessError: [],
    bankError: [],
    otherError:[]
  });
  const ERROR_KEY_MAP: Record<ErrorSource, keyof ErrorsState> = {
    ADDRESS: "addressError",
    BUSINESS: "businessError",
    BANK: "bankError",
    OTHERS: "otherError",
  };
  const [updatedBusinessForm, setUpdatedBusinessForm] =
    useState<BusinessDetails>({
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

  const [businessIdentifier, setBusinessIdentifier] = useState<any>({
    priDocumentType: "",
    priDocumentId: "",
    priRegisteredName: "",
    othDocumentType: "",
    othDocumentId: "",
    othRegisteredName: "",
  });

  const [addressForm, setAddressForm] = useState<AddressFormData>({
    addressType: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    country: "INDIA",
    pincode: "",
  });

  const [bankAccountForm, setBankAccountForm] = useState<BankAccountFormData>({
    businessVpa: "",
    typeOfAccount: "",
    ifsc: "",
    accountNumber: "",
    beneficiaryName: "",
  });

  const [otherDetailsForm, setOtherDetailsForm] =
    useState<OtherDetailsFormData>({
      contactNumber: "",
      secondaryEmail: "",
      cin: "",
      din: "",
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
      }),
    );
  }

  useEffect(() => {
    async function getDetails() {
      try {
        dispatch(updateLoadingDetails({ isLoading: true }));
        let deatils = await onBoardingService.getReviewDetails();
        deatils = structuredClone(deatils);
        setReviewDetails(deatils);
        patchReviewwDetails(deatils);
        dispatch(updateLoadingDetails({ isLoading: false }));
      } catch (error) {
        console.log(error);
        dispatch(
          updateErrorDetails({
            title: "Error",
            displayError: error.message,
            success: false,
          }),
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
    const businessObj: BusinessDetails = {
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
    console.log(businessObj);
    setUpdatedBusinessForm(businessObj);

    const identifiers = details[0].identifiers || [];
    console.log(identifiers);

    setBusinessIdentifier({
      priDocumentType:
        identifiers.find((i) => i.primaryBusinessIdentifier)?.documentName ||
        "",
      priDocumentId:
        identifiers.find((i) => i.primaryBusinessIdentifier)?.documentId || "",
      priRegisteredName:
        identifiers.find((i) => i.primaryBusinessIdentifier)?.registeredName ||
        identifiers.find((i) => i.primaryBusinessIdentifier)?.documentName ||
        "",
      othDocumentType:
        identifiers.find((i) => !i.primaryBusinessIdentifier)?.documentName ||
        "",
      othDocumentId:
        identifiers.find((i) => !i.primaryBusinessIdentifier)?.documentId || "",
      othRegisteredName:
        identifiers.find((i) => !i.primaryBusinessIdentifier)?.registeredName ||
        identifiers.find((i) => !i.primaryBusinessIdentifier)?.documentName ||
        "",
    });

    const addr = details[0].address;
    console.log(addr);

    if (addr) {
      setAddressForm({
        addressType: addr.addressType || "",
        addressLine1: addr.addressLine1 || "",
        addressLine2: addr.addressLine2 || "",
        city: addr.city || "",
        state: addr.state || "",
        country: addr.country || "INDIA",
        pincode: addr.pincode || "",
      });
    }
    const bank = details[0].bankAccounts[0];

    setBankAccountForm({
      businessVpa: bank.businessVpa,
      typeOfAccount: bank.accountType,
      ifsc: bank.ifsc,
      accountNumber: bank.accountNumber,
      beneficiaryName: bank.beneficiaryName,
    });

    const other = details[0].otherDetails[0];
    setOtherDetailsForm({
      contactNumber: other.alternateContact,
      secondaryEmail: other.alternateEmail,
      cin: other.cin,
      din: other.din,
    });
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
          }),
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
            setIsSheetOpen(false);
            dispatch(updateLoadingDetails({ isLoading: false }));
            dispatch(
              updateErrorDetails({
                title: "Success",
                displayError: "Onboarding process completed",
                success: true,
              }),
            );

            navigate("/dashboard");
          }

          // ❌ FAILED
          if (status === "FAILED") {
            clearInterval(intervelRef.current);
            setIsSheetOpen(false);
            dispatch(updateLoadingDetails({ isLoading: false }));
            dispatch(
              updateErrorDetails({
                title: "Failed",
                displayError: "Onboarding process failed",
                success: false,
              }),
            );
          }

          // ⏰ TIMEOUT
          if (attempts >= maxAttempts) {
            clearInterval(intervelRef.current);
            setIsSheetOpen(false);
            dispatch(updateLoadingDetails({ isLoading: false }));
            dispatch(
              updateErrorDetails({
                title: "In Progress",
                displayError:
                  "Onboarding is taking longer than expected. Please check later.",
                success: false,
              }),
            );
          }
        } catch (error) {
          console.error("Polling error:", error);
        }
      }, 2000);
    } catch (error) {
      setIsSheetOpen(false);
      dispatch(updateLoadingDetails({ isLoading: false }));
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: error?.message || "Something went wrong",
          success: false,
        }),
      );
    }
  };

  const handleClearError = () => {
    dispatch(
      updateErrorDetails({ title: null, displayError: null, success: null }),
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

  const onUpdateHandler = async () => {
    try {
      dispatch(updateLoadingDetails({ isLoading: true }));
      //Business Detaiils
      console.log(updatedBusinessForm);
      await onBoardingService.updateBusinessDetails(updatedBusinessForm);

      //Business Identifier
      console.log(businessIdentifier);
      await onBoardingService.updateBusinessIdentifer([
        {
          businessId: updatedBusinessForm.businessId,
          documentId: businessIdentifier.priDocumentId,
          documentName: businessIdentifier.priDocumentType,
          registeredName: businessIdentifier.priRegisteredName,
          primaryBusinessIdentifier: true,
        },
      ]);
      await onBoardingService.updateBusinessIdentifer([
        {
          businessId: updatedBusinessForm.businessId,
          documentId: businessIdentifier.othDocumentId,
          documentName: businessIdentifier.othDocumentType,
          registeredName: businessIdentifier.othRegisteredName,
          primaryBusinessIdentifier: false,
        },
      ]);

      // Address Details
      console.log(addressForm);
      await onBoardingService.updateAddress({
        businessId: updatedBusinessForm.businessId,
        ...addressForm,
      });

      // Bank Details
      console.log(bankAccountForm);
      await onBoardingService.updateBankAccount([
        {
          businessId: updatedBusinessForm.businessId,
          businessVpa: bankAccountForm.businessVpa,
          accountType: bankAccountForm.typeOfAccount,
          ifsc: bankAccountForm.ifsc,
          accountNumber: bankAccountForm.accountNumber,
          beneficiaryName: bankAccountForm.beneficiaryName,
          defaultAccount: true,
        },
      ]);

      // Other Details
      console.log(otherDetailsForm);
      await onBoardingService.updateOtherDetails({
        businessId: updatedBusinessForm.businessId,
        countryCode: "+91",
        alternateContact: otherDetailsForm.contactNumber,
        alternateEmail: otherDetailsForm.secondaryEmail,
        cin: otherDetailsForm.cin,
        din: otherDetailsForm.din,
      });

      dispatch(
        updateErrorDetails({
          title: "Success",
          displayError: "Updated successfully.",
          success: true,
        }),
      );
      dispatch(updateLoadingDetails({ isLoading: false }));
      setIsEdit(!isEdit);
    } catch (error) {
      updateErrorDetails({
        title: "Failed",
        displayError: "Failed to update",
        success: false,
      });
      dispatch(updateLoadingDetails({ isLoading: false }));
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }
  };

  /*Download document*/
  const downloadDocHandler = async (documentId) => {
    try {
      console.log(documentId);
      const response = await onBoardingService.downloadDocuments(documentId);
      if (response.statusCode == 200) {
        console.log(response.data);
        const link = document.createElement("a");
        link.href = `data:image/png;base64,` + response.data.content;
        link.download = response.data.documentName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (error) {
      console.log(error);
    }
  };

  /*Handler Error*/
  const handleError = (error: any[], sourceError: ErrorSource) => {
    setErrors((prevErrors) => {
      const key = ERROR_KEY_MAP[sourceError];

      const updatedErrors = {
        ...prevErrors,
        [key]: error,
      };

      const hasError = Object.values(updatedErrors).some(
        (errArr) => errArr.length > 0,
      );

      setIsError(hasError);

      return updatedErrors;
    });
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
            onError={(error) => handleError(error, "BUSINESS")}
          />

          <div className="flex justify-between items-center mt-2">
            <h2 className="text-[18px] font-bold mb-0 ">Business Identifier</h2>
            <div className="flex-grow mx-4 h-[1px] bg-gray-300" />
            <div className="text-[18px] flex font-bold mb-0 text-[#0E7077]">
              <p>Step</p>{" "}
              <div className="bg-[#0E7077] w-6 h-6 ml-2  flex items-center justify-center text-[#fff] rounded-full">
                <span>2</span>
              </div>
            </div>
          </div>
          <BusinessIdentifierForm
            value={businessIdentifier}
            isEdit={isEdit}
            onChange={setBusinessIdentifier}
          />

          <div className="flex justify-between items-center mt-2">
            <h2 className="text-[18px] font-bold mb-0 ">Address</h2>
            <div className="flex-grow mx-4 h-[1px] bg-gray-300" />
            <div className="text-[18px] flex font-bold mb-0 text-[#0E7077]">
              <p>Step</p>{" "}
              <div className="bg-[#0E7077] w-6 h-6 ml-2  flex items-center justify-center text-[#fff] rounded-full">
                <span>3</span>
              </div>
            </div>
          </div>

          <AddressForm
            value={addressForm}
            isEdit={isEdit}
            onChange={setAddressForm}
            onError={(error) => handleError(error, "ADDRESS")}
          />

          <div className="flex justify-between items-center mt-2">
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

          <BankAccountForm
            value={bankAccountForm}
            isEdit={isEdit}
            onChange={setBankAccountForm}
            onError={(error) => handleError(error, "BANK")}
          />

          <div className="flex justify-between items-center mt-2">
            <h2 className="text-[18px] font-bold mb-0 ">Other Details</h2>
            <div className="flex-grow mx-4 h-[1px] bg-gray-300" />
            <div className="text-[18px] flex font-bold mb-0 text-[#0E7077]">
              <p>Step</p>{" "}
              <div className="bg-[#0E7077] w-6 h-6 ml-2  flex items-center justify-center text-[#fff] rounded-full">
                <span>5</span>
              </div>
            </div>
          </div>

          <OtherDetailsForm
            value={otherDetailsForm}
            isEdit={isEdit}
            onChange={setOtherDetailsForm}
            onError={(error) => handleError(error, "OTHERS")}
          />

          <div className="flex justify-between items-center mt-2">
            <h2 className="text-[18px] font-bold mb-0 ">Documents</h2>
            <div className="flex-grow mx-4 h-[1px] bg-gray-300" />
            <div className="text-[18px] flex font-bold mb-0 text-[#0E7077]">
              <p>Step</p>
              <div className="bg-[#0E7077] w-6 h-6 ml-2  flex items-center justify-center text-[#fff] rounded-full">
                <span>6</span>
              </div>
            </div>
          </div>

          {reviewDetails.data.pan.businesses[0].documents.length > 0 &&
            reviewDetails.data.pan.businesses[0].documents.map(
              (document, index) => {
                return (
                  <div className="flex justify-between" key={index}>
                    <h3 className="flex-1">{document.documentName}</h3>
                    <Button
                      onClick={() => downloadDocHandler(document.value)}
                      className="bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
                    >
                      Download
                    </Button>
                  </div>
                );
              },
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
                disabled={isError}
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

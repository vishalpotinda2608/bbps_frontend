import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PageLayout from "../PageLayout";
import { ValidatedInput } from "../ui/validated-input";
import {
  CIN_REGEX,
  DIN_REGEX,
  EMAIL_REGEX,
  MOBILE_REGEX,
} from "@/constants/regex";
import onBoardingService from "@/services/api/onBoardingService";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setCurrentStep,
  updateOtherDetails,
} from "@/store/slices/onboardingSlice";
import ErrorModal from "@/error/Error";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";

const OtherDetails = ({
  activeStep,
  setActiveStep,
}: {
  activeStep: number;
  setActiveStep: (step: number) => void;
}) => {
  const { otherDetails } = useAppSelector((state) => state.onboarding);
  const { businessDetails } = useAppSelector((state) => state.onboarding);
  const [formVals, setFormVals] = React.useState({
    contactNumber: otherDetails.alternateContNum || "",
    secondaryEmail: otherDetails.secondaryEmail || "",
    cin: otherDetails.cin || "",
    din: otherDetails.din || "",
  });

  const [error, setError] = React.useState([]);
  const dispatch = useAppDispatch();
  const [notShowSubm, setNotShowSubm] = React.useState(true);
  const [displayError, setDisplayError] = React.useState(null);
  const { errorDetails } = useAppSelector((state) => state.error);

  // useEffect(() => {
  //   async function getDetails() {
  //     const deatils = await onBoardingService.getOtherDetails();
  //     // if(deatils.IFSC !== ''){
  //     //   console.log('---------------------------running')
  //     //   setNotShowSubm(false)
  //     // }
  //     // setData(data)
  //     if (deatils) {
  //       setFormVals({
  //         contactNumber: deatils.contactNumber || "",
  //         primaryEmail: deatils.primaryEmail || "",
  //         cin: deatils.cin || "",
  //         din: deatils.din || "",
  //       });
  //     }
  //   }
  //   getDetails();
  // }, []);

  // if (errorDetails.displayError) {
  //       setTimeout(() => {
  //         dispatch(
  //           updateErrorDetails({ title: null, displayError: null, success: null })
  //         );
  //       }, 5000);
  //     }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNotShowSubm(true);
    setFormVals((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleClear = () => {
    setNotShowSubm(true);
    setFormVals({
      contactNumber: "",
      secondaryEmail: "",
      cin: "",
      din: "",
    });
  };

  const isError = (fieldName: string) => {
    if (!error.find((val) => val == fieldName)) {
      setError((prevVal) => [...prevVal, fieldName]);
    }
  };

  const removError = (fileName: string) => {
    if (error.find((val) => val == fileName)) {
      setError((preVal) => preVal.filter((val) => val != fileName));
    }
  };

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // dispatch(
      //   updateAddress({
      //     ...formVals
      //   })
      // );
      dispatch(updateLoadingDetails({ isLoading: true }));
      dispatch(
        updateOtherDetails({
          alternateContNum: formVals.contactNumber,
          priEmail: formVals.secondaryEmail,
          cin: formVals.cin,
          din: formVals.din,
        })
      );
      // setDisplayError(null);
      updateErrorDetails({ title: null, displayError: null, success: null });

      const res = await onBoardingService.addOtherDetails({
        businessId: businessDetails.businessId,
        countryCode: "+91",
        alternateContact: formVals.contactNumber,
        alternateEmail: formVals.secondaryEmail,
        cin: formVals.cin,
        din: formVals.din,
      });

      // if(response){
      //   throw(response)
      // }
      // setDisplayError(null);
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

    // Update Redux store
    // dispatch(
    //   updateBusinessDetails({
    //     ...formValues,
    //     businessType,
    //     lineOfBusiness,
    //     b2bId,
    //   })
    // );
    dispatch(setCurrentStep(5));
    setActiveStep(5);
    // Send Http Request
    console.log("-----------------------------------------", formVals);
  };

  // const handleClearError = () => {
  //   setDisplayError(null);
  // };

  const skipHandler = () => {
    setActiveStep(5);
    dispatch(setCurrentStep(5));
  };

  return (
    <form
      className="flex flex-col gap-5 bg-[#fff] p-8 flex-1 mx-4 rounded-[10px]  mt-28 mb-[130px]"
      onSubmit={handleContinue}
    >
      {/* Alternate contact Number */}
      {/* <ErrorModal
        title="Error"
        errorMessage={displayError}
        open={displayError ? true : false}
        clearError={handleClearError}
      ></ErrorModal> */}
      <div>
        <div className="flex items-center justify-between">
          <label className="block text-[15px] font-semibold ">
            Alternate Contact Number
          </label>
          <button
            onClick={skipHandler}
            className="text-[#09A0DC] underline  font-medium hover:opacity-80"
          >
            Skip
          </button>
        </div>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Enter Alternate Contact Number"
          value={formVals.contactNumber}
          name="contactNumber"
          onChange={handleInputChange}
          pattern={MOBILE_REGEX}
          errorMessages={{
            pattern: "Please enter a valid contact number",
          }}
          errorClassName="border-red-500"
          addError={isError}
          removErr={removError}
        />
      </div>
      {/* Primary Email ID */}
      <div>
        <label className="block mb-1 text-[15px] font-semibold">
          Secondary Email ID
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Enter Secondary Email ID"
          value={formVals.secondaryEmail}
          name="secondaryEmail"
          onChange={handleInputChange}
          pattern={EMAIL_REGEX}
          errorMessages={{
            pattern: "Please enter a valid email",
          }}
          errorClassName="border-red-500"
          addError={isError}
          removErr={removError}
        />
      </div>
      {/* CIN */}
      <div>
        <label className="block mb-1 text-[15px] font-semibold ">CIN</label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Enter CIN"
          value={formVals.cin}
          name="cin"
          onChange={handleInputChange}
          pattern={CIN_REGEX}
          errorMessages={{
            pattern: "Please enter a valid CIN",
          }}
          errorClassName="border-red-500"
          addError={isError}
          removErr={removError}
        />
      </div>
      {/* DIN */}
      <div>
        <label className="block mb-1 text-[15px] font-semibold ">DIN</label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Enter DIN"
          value={formVals.din}
          name="din"
          onChange={handleInputChange}
          pattern={DIN_REGEX}
          errorMessages={{
            pattern: "Please enter a valid DIN",
          }}
          errorClassName="border-red-500"
          addError={isError}
          removErr={removError}
        />
      </div>
      {/* Actions */}
      {/* <div className="flex gap-4 mt-2 mb-3"> */}
      <div className="flex z-4 fixed bottom-[45px] gap-4 px-5 py-2 self-center bg-[#79D0B7] justify-center w-full">
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="flex-1 text-[#0E7077] border-[#0E7077] bg-transparent"
          onClick={handleClear}
        >
          Clear
        </Button>
        <Button
          type="submit"
          size="lg"
          disabled={error.length > 0 && notShowSubm}
          className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
        >
          Save & Proceed
        </Button>
      </div>
      <BBPSNPSTFooter />
    </form>
  );
};

export default OtherDetails;

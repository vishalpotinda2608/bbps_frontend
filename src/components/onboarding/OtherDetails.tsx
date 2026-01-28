import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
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

  console.log(otherDetails);
  const [formVals, setFormVals] = React.useState({
    contactNumber: otherDetails.alternateContNum || "",
    secondaryEmail: otherDetails.secondaryEmail || "",
    cin: otherDetails.cin || "",
    din: otherDetails.din || "",
  });

  const [error, setError] = React.useState([]);
  const dispatch = useAppDispatch();
  const [notShowSubm, setNotShowSubm] = React.useState(true);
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
      if (res.data.statusCode == 200 || res.data.statusCode == 201) {
        dispatch(
          updateOtherDetails({
            alternateContNum: formVals.contactNumber,
            secondaryEmail: formVals.secondaryEmail,
            cin: formVals.cin,
            din: formVals.din,
            isEdit: true,
          }),
        );
        dispatch(
          updateErrorDetails({
            title: "Success",
            displayError: "Other details saved successfully.",
            success: true,
          }),
        );
        dispatch(setCurrentStep(4));
        setActiveStep(4);
      } else {
        dispatch(
          updateErrorDetails({
            title: "Error",
            displayError: "Failed to save others details.",
            success: false,
          }),
        );
      }
    } catch (error) {
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: error,
          success: false,
        }),
      );
      return;
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }

    dispatch(setCurrentStep(5));
    setActiveStep(5);
    // Send Http Request
  };

  const handleUpdateContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // dispatch(
      //   updateAddress({
      //     ...formVals
      //   })
      // );
      dispatch(updateLoadingDetails({ isLoading: true }));

      // setDisplayError(null);
      updateErrorDetails({ title: null, displayError: null, success: null });

      const res = await onBoardingService.updateOtherDetails({
        businessId: businessDetails.businessId,
        countryCode: "+91",
        alternateContact: formVals.contactNumber,
        alternateEmail: formVals.secondaryEmail,
        cin: formVals.cin,
        din: formVals.din,
      });
      if (res.statusCode == 200 || res.statusCode == 201) {
        dispatch(
          updateOtherDetails({
            alternateContNum: formVals.contactNumber,
            secondaryEmail: formVals.secondaryEmail,
            cin: formVals.cin,
            din: formVals.din,
            isEdit: true,
          }),
        );
        dispatch(
          updateErrorDetails({
            title: "Success",
            displayError: "Other details saved successfully.",
            success: true,
          }),
        );
        dispatch(setCurrentStep(4));
        setActiveStep(4);
      } else {
        dispatch(
          updateErrorDetails({
            title: "Error",
            displayError: "Failed to save others details.",
            success: false,
          }),
        );
      }
    } catch (error) {
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: error,
          success: false,
        }),
      );
      return;
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }

    dispatch(setCurrentStep(5));
    setActiveStep(5);
    // Send Http Request
  };

  const skipHandler = () => {
    setActiveStep(5);
    dispatch(setCurrentStep(5));
  };

  return (
    <form
      className="flex flex-col gap-5 bg-[#fff] p-8 flex-1 mx-4 rounded-[10px]  mt-28 mb-[130px]"
      onSubmit={handleContinue}
    >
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

        {!otherDetails.isEdit ? (
          <Button
            type="submit"
            size="lg"
            disabled={error.length > 0 && notShowSubm}
            className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
          >
            Save & Proceed
          </Button>
        ) : (
          <Button
            onClick={handleUpdateContinue}
            type="button"
            size="lg"
            disabled={error.length > 0 && notShowSubm}
            className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
          >
            Update & Proceed
          </Button>
        )}
      </div>
      <BBPSNPSTFooter />
    </form>
  );
};

export default OtherDetails;

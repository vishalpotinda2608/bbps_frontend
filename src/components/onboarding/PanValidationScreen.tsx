import { useAppDispatch, useAppSelector } from "@/store/hooks";
// import PanVerification from "./PanVerification";
import onBoardingService from "@/services/api/onBoardingService";
import { useEffect, useState } from "react";
import { ValidatedInput } from "../ui/validated-input";
import { ALPHABET_REGEX, PAN_REGEX } from "@/constants/regex";
import B2bIdSection from "./B2bIdSection";
import { Button } from "../ui/button";
import { updatePanValidation } from "@/store/slices/onboardingSlice";
import ValidationErrorModal from "@/error/ValidationError";
// import { title } from "process";
import ErrorModal from "@/error/Error";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
import { BHARAT_CONNECT_1, POWERDBY_NPST_BLACK } from "@/constants/images";

const requiredVals = ["panNumber", "nameOnCard", "b2bId"];

const PanValidaionScreen = ({
  goToOnboarding,
}: {
  goToOnboarding: (b2bId: string) => void;
}) => {
  const { panValidation, isPanVerified: reduxPanVerified } = useAppSelector(
    (state) => state.onboarding
  );
  const { businessDetails } = useAppSelector((state) => state.onboarding);
  const [isPanVerified, setIsPanVerified] = useState(reduxPanVerified);
  const [isB2bIdVerified, setIsB2bIdVerified] = useState(false);
  const [isCustomise, setIsCustomise] = useState(true);
  const [formValu, setForrmValu] = useState({
    mobileNumber: panValidation.mobileNumber,
    panNumber: panValidation.panNumber,
    nameOnCard: panValidation.nameOnCard,
    b2bId: businessDetails.b2bId,
  });

  //   const [nameOnCard, setNameOnCard] = useState("");
  const [error, setError] = useState([]);
  const [displayError, setDisplayError] = useState({
    title: "",
    errorMessage: "",
  });
  const dispatch = useAppDispatch();
  const [permaDisable, setPermaDisable] = useState(false);
  const { errorDetails } = useAppSelector((state) => state.error);

  useEffect(() => {
    console.log(panValidation)
    setForrmValu({
      mobileNumber: panValidation.mobileNumber,
      panNumber: panValidation.panNumber,
      nameOnCard: panValidation.nameOnCard,
      b2bId: businessDetails.b2bId,
    });
  }, [panValidation]);

  useEffect(() => {
    console.log("Called")
    setError(requiredVals.filter((valu) => panValidation[valu] == ""));
  }, []);

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    fieldName: string
  ) => {
    setForrmValu((preValu) => ({
      ...preValu,
      [fieldName]: event.target.value,
    }));
  };

  const handleB2bIdChange = (newValue: string) => {
    // console.log('---------------------------------,b2bId')
    setForrmValu((preValu) => ({ ...preValu, b2bId: newValue }));
    setError((preValu) => preValu.filter((valu) => valu != "b2bId"));
    console.log(
      "----------------------------------------The New Value Is",
      newValue,
      "-----------------------------------------"
    );
  };

  const verifyHandler = (idIsVerified: boolean) => {
    // setIsPanVerified(idIsVerified);
    console.log("----------------------------idIsVerified: ", idIsVerified);
    if (idIsVerified) {
      setError((preValu) => preValu.filter((valu) => valu != "b2bId"));
    }
  };

  const handleCheckEligibility = async (event) => {
    event.preventDefault();
    dispatch(updateLoadingDetails({ isLoading: true }));
    const response = await onBoardingService.panVerify({
      pan: formValu.panNumber,
      registeredName: formValu.nameOnCard,
      type: "SOLE PROP",
    });
    if (response.status == "Verified") {
      setForrmValu((preValu) => ({ ...preValu, b2bId: response.data.b2bId }));
      setPermaDisable(false);
      setIsPanVerified(true);
      dispatch(
        updateErrorDetails({
          title: "PAN Validation Successful!",
          displayError:
            "Please proceed with creating unique B2B ID for your account.",
          success: true,
        })
      );
      dispatch(
        updatePanValidation({
          panNumber: formValu.panNumber,
          nameOnCard: formValu.nameOnCard,
        })
      );
      setError(requiredVals.filter((valu) => businessDetails[valu] == ""));
    } else {
      if (panValidation.panNumber != "") {
        setPermaDisable(true);
      }
      setIsPanVerified(false);

      dispatch(
        updateErrorDetails({
          title: "Duplicate PAN!",
          displayError:
            "Please login using the mobile number assigned to B2B Id.",
          success: false,
        })
      );
    }
    dispatch(updateLoadingDetails({ isLoading: false }));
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

  const handleCustomise = (customise: boolean) => {
    setIsCustomise(customise);
    if (customise) {
      setError((preValu) =>
        preValu.includes("b2bId") ? [...preValu] : [...preValu, "b2bId"]
      );
    }
  };

  const handleDisplayError = (errorMessage: {
    title: string;
    errorMessage: string;
    success: boolean;
  }) => {
    // setDisplayError(errorMessage);
    dispatch(
      updateErrorDetails({
        title: errorMessage.title,
        displayError: errorMessage.errorMessage,
        success: errorMessage.success,
      })
    );
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "10px",
        margin:'15px',
        paddingTop:'1px',
        paddingBottom:'10px'
      }}
    >
      <form
        className="flex flex-col gap-5 flex-1 mx-5 px-2 mt-8 self-center"
        onSubmit={() => goToOnboarding(formValu.b2bId)}
      >
        <div>
          <label className="block mb-1 text-[15px] font-semibold text">
            Buyer Mobile Number<span className="text-[#ea384c] ml-1">*</span>
          </label>
          <p>{formValu.mobileNumber}</p>
        </div>
        <hr />
        <div>
          <p className="font-bold mb-[6px]">PAN Mapped</p>
          <label className="block mb-1 text-[15px] font-semibold text">
            Permanant Account Number
            <span className="text-[#ea384c] ml-1">*</span>
          </label>
          {panValidation.panNumber != "" ? (
            <p>{formValu.panNumber}</p>
          ) : (
            <ValidatedInput
              className="bg-[#F3F3F3] text-[#222]  placeholder:text"
              placeholder="Enter Permanant Account Number"
              name="panNumber"
              value={formValu.panNumber}
              onChange={(event) => handleInputChange(event, "panNumber")}
              required
              pattern={PAN_REGEX.source}
              errorMessages={{
                required: "PAN is required",
                pattern: "Please enter a valid PAN (e.g., AAAAA9999A)",
              }}
              errorClassName="border-red-500"
              addError={isError}
              removErr={removError}
            />
          )}
        </div>
        <div>
          <label className="block mb-1 text-[15px] font-semibold text">
            Name on Card<span className="text-[#ea384c] ml-1">*</span>
          </label>
          {panValidation.nameOnCard != "" ? (
            <p>{formValu.nameOnCard}</p>
          ) : (
            <ValidatedInput
              className="bg-[#F3F3F3] text-[#222]  placeholder:text"
              placeholder="Enter Name on Card"
              name="nameOnCard"
              value={formValu.nameOnCard}
              onChange={(event) => handleInputChange(event, "nameOnCard")}
              required
              pattern={ALPHABET_REGEX}
              errorMessages={{
                required: "Name is required",
                pattern: "Only alphabets and spaces are allowed",
              }}
              errorClassName="border-red-500"
              addError={isError}
              removErr={removError}
            />
          )}
        </div>
        <hr />
        {isPanVerified && (
          <B2bIdSection
            value={formValu.b2bId}
            onChange={handleB2bIdChange}
            onVerify={verifyHandler}
            onCustomise={handleCustomise}
            errorInfo={handleDisplayError}
            onVerifyComplete={setIsB2bIdVerified}
            isCustomise={isCustomise}
          />
        )}
        {/* <div className="flex fixed bottom-0 self-center justify-center w-full"> */}
        <div className="flex  pb-2 fixed bottom-8 self-center bg-white justify-center w-full">
          {isPanVerified ? (
            <Button
              type="submit"
              className="bg-[#0E7077] hover:bg-[#0E7077] text-white w-[90%] mb-2 py-6 rounded-[8px]"
              disabled={
                error.length > 0 ||
                (!isCustomise &&
                  (formValu.b2bId == "" ||
                    formValu.b2bId == null ||
                    (Array.isArray(formValu.b2bId)
                      ? formValu.b2bId.length > 0
                      : false))) ||
                (isCustomise && error.includes("b2bId"))
              }
            >
              Create Account
            </Button>
          ) : (
            <Button
              type="button"
              className="bg-[#0E7077] hover:bg-[#0E7077] text-white w-[90%] mb-2 py-6 rounded-[8px]"
              disabled={error.length > 0 || permaDisable}
              onClick={handleCheckEligibility}
            >
              Check Eligibility
            </Button>
          )}
        </div>
          <div className="flex  w-full fixed bottom-2 items-center justify-center mt-4 space-x-6 opacity-90">
            <img src={BHARAT_CONNECT_1} alt="Bharat Connect" className="h-7 w-auto" />
            <img src={POWERDBY_NPST_BLACK} alt="NPST" className="h-7 w-auto" />
          </div>
      </form>
    </div>
  );
};

export default PanValidaionScreen;

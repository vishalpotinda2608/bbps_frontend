import ValidationErrorModal from "@/error/ValidationError";
import DrawerInputForm from "./DrawerInputForm";
import {
  BusinessDetailsObj,
  dispatchName,
  DrawerFieldAllVals,
  DrawerFields,
  EditableFields,
  isRequiredFields,
  RadioFields,
  REGEX_PATTERN,
} from "@/constants/ProfileBusinessDetalis";
import {
  Drawer,
  DrawerContent,
  DrawerHandle,
  DrawerOverlay,
  DrawerPortal,
  DrawerTitle,
} from "../ui/drawer";
import RadioInputForm from "./RadioInputForm";
import TextInputForm from "./TextInputForm";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useEffect, useState } from "react";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import {
  updateAddress,
  updateBankAccountDetails,
  updateBusinessDetails,
} from "@/store/slices/onboardingSlice";
import { updateOtherDetails } from "@/store/slices/purchaseOrderSlice";
import { useMutation } from "@tanstack/react-query";
import profileService from "@/services/api/profileService";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";

const EditProfileV2 = ({
  drawerState,
  setDrawerState,
}: {
  drawerState: boolean;
  setDrawerState: (isOpen: boolean) => void;
}) => {
  const { onboarding } = useAppSelector((state) => state);
  const [formValues, setFormValues] = useState({ ...onboarding });
  const [error, setError] = useState([]);
  const [notShowSubm, setNotShowSubm] = useState(false);
  const [isActionSave, setIsActionSave] = useState(false);
  const { errorDetails } = useAppSelector((state) => state.error);
  const [isActionButtonClicked, setIsActionButtonClicked] = useState(false);
  //   const [isNotInitialized, setIsNotInitialized] = useState(false);

  const { mutate } = useMutation({
    mutationFn: profileService.editProfile,
    onMutate: async (data) => {},
  });

  const dispatch = useAppDispatch();

  useEffect(() => {
    setFormValues({ ...onboarding });
    // setIsNotInitialized(false)
  }, [onboarding]);

  const handleDrawerChange = (value: string) => {
    if (value == "selectedAddressType") {
      setError((preValu) =>
        preValu.filter((valu) => valu != "selectedAddressType")
      );
    } else {
      setError((preValu) => preValu.filter((valu) => valu != "selectedState"));
    }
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNotShowSubm(true);
    setFormValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
      [EditableFields[e.target.name]]: {
        ...prev[EditableFields[e.target.name]],
        [e.target.name]: e.target.value,
      },
    }));
  };

  const handleClearError = () => {
    dispatch(
      updateErrorDetails({ title: null, displayError: null, success: null })
    );
  };

  const handleCose = () => {
    console.log("------------------------running");
    setIsActionButtonClicked(false);
    // setOpenModal(true)
  };

  const handleBack = () => {
    setIsActionButtonClicked((preValu) => !preValu);
    setIsActionSave(false);
  };

  const handleSave = () => {
    setIsActionButtonClicked((preValu) => !preValu);
    setIsActionSave(true);
  };

  const handleContinue = async () => {
    if (isActionSave) {
      // e.preventDefault()
      // const keyValue = BusinessDetailsTitle[editPage];
      try {
        //   await apiEndPoints(sliceName, { ...formValues, businessId: businId });
        const payload = Object.keys(EditableFields).reduce(
          (newArr, curr, index) => {
            if (curr == "typeOfAccount") {
              newArr["accountType"] = formValues[EditableFields[curr]][curr];
              return newArr;
            }
            newArr[curr] = formValues[EditableFields[curr]][curr];
            return newArr;
          },
          {
            brandName: "",
            addressType: "",
            addressLine1: "",
            addressLine2: "",
            city: "",
            state: "",
            country: "",
            pincode: "",
            businessVpa: "",
            accountType: "",
            ifsc: "",
            accountNumber: "",
            beneficiaryName: "",
            alternateContNum: "",
          }
        );
        // console.log('------------------- payload',payload)
        mutate(payload);
        setIsActionButtonClicked(false);
        // setOpenModal(false)
        setDrawerState(false);

        dispatch(updateBusinessDetails({ ...formValues.businessDetails }));
        dispatch(
          updateBankAccountDetails({ ...formValues.bankAccountDetails })
        );
        dispatch(updateAddress({ ...formValues.address }));
        dispatch(updateOtherDetails({ ...formValues.otherDetails }));

        const tempArr = Object.values(EditableFields);

        const dispatchArr = [...new Set(tempArr)];

        // console.log("------------------------- dispatchArr ", dispatchArr);

        dispatchArr.map((valu) =>
          dispatch(dispatchName[valu]({ ...formValues[valu] }))
        );

        dispatch(
          updateErrorDetails({
            title: "Success",
            displayError: "Saved Data SuccessFully",
            success: true,
          })
        );
      } catch (error) {
        dispatch(
          updateErrorDetails({
            title: "Error",
            displayError: "Unable To Save Data",
            success: false,
          })
        );
        setIsActionButtonClicked(false);
        setDrawerState(false);
      }
    } else {
      setFormValues(onboarding);
      setIsActionButtonClicked(false);
      // setOpenModal(false)
      setDrawerState(false);
    }
  };

  const formFields = Object.keys(EditableFields).reduce(
    (tempObj, currValu, index) => {
      // console.log("-------------################### currValu", currValu);
      // let isDisabled;
      const label = currValu + "label";
      const pattern = currValu + "pattern";
      const isRequired = currValu + "isRequired";
      tempObj[label] = BusinessDetailsObj[currValu];
      tempObj[pattern] = REGEX_PATTERN[currValu]
        ? REGEX_PATTERN[currValu]
        : null;
      tempObj[isRequired] = isRequiredFields.includes(currValu);
      return tempObj;
    },
    {}
  );

  const formsMap = Object.keys(EditableFields).map((key) =>
    DrawerFields.includes(key) ? (
      <DrawerInputForm
        selectedValueType={formValues[EditableFields[key]][key]}
        setSelectedValueType={(newValu) =>
          setFormValues((preValu) => ({
            ...preValu,
            [EditableFields[key]]: {
              ...preValu[EditableFields[key]],
              [key]: newValu,
            },
          }))
        }
        allValueType={DrawerFieldAllVals[key]}
        handleDrawerChange={handleDrawerChange}
        label={formFields[key + "label"]}
      />
    ) : (
      <TextInputForm
        formValu={formValues[EditableFields[key]][key]}
        handleInputChange={handleInputChange}
        isError={isError}
        removError={removError}
        label={formFields[key + "label"]}
        pattern={formFields[key + "pattern"]}
        name={key}
        isDisabled={formFields[key + "isDisabled"]}
        isRequired={formFields[key + "isRequired"]}
      />
    )
  );

  const displayContent = isActionSave
    ? "You're about to save your changes. Continue?"
    : "Do you want to exit without saving your changes?";

  return (
    <div>
      <ValidationErrorModal
        title={errorDetails.title}
        errorMessage={errorDetails.displayError}
        open={errorDetails.displayError ? true : false}
        clearError={handleClearError}
        success={errorDetails.success}
      ></ValidationErrorModal>
      <Drawer
        open={drawerState}
        onOpenChange={setDrawerState}
        onClose={handleCose}
      >
        <DrawerPortal>
          <DrawerOverlay />
          <DrawerHandle />
          <DrawerContent className="max-h-[90vh] pb-4">
            <DrawerTitle></DrawerTitle>
            {isActionButtonClicked ? (
              <form>
                <p className="text-start ml-4 mb-2 text-[#042A2F]" style={{fontSize:'20px'}}>
                  Confirmation
                </p>
                <hr />
                <p className="text-center my-2 text-[#042A2F]">
                  {displayContent}
                </p>
                <div className="flex gap-4 px-5 py-2 self-center bg-white border border-white justify-center w-full">
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="flex-1 text-[#0E7077] border-[#0E7077] bg-transparent hover:bg-[#98EFCE]"
                    onClick={handleBack}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    className="flex-1 h-10 rounded-[12px] bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
                    disabled={error.length > 0 && notShowSubm}
                    onClick={handleContinue}
                  >
                    Continue
                  </Button>
                </div>
              </form>
            ) : (
              <form className="max-h-[70vh] mb-12 overflow-y-auto">
                <div>
                  <p className="px-2 font-bold w-full bg-[#fff] mt-0 fixed">
                    Edit Profile
                  </p>
                </div>
                <div className="mt-8 pb-12">
                  {...formsMap}
                  {/* <div className="flex gap-4 px-5 py-2 self-center bg-white border border-white justify-center w-full"> */}
                  <div className="flex z-4 fixed bottom-[45px] gap-4 px-5 py-2 self-center bg-[#79D0B7] justify-center w-full">
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      className="flex-1 text-[#0E7077] border-[#0E7077] bg-transparent hover:bg-[#98EFCE]"
                      onClick={handleBack}
                    >
                      Back
                    </Button>
                    <Button
                      type="submit"
                      size="lg"
                      className="flex-1 h-10 rounded-[12px] bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
                      disabled={error.length > 0 && notShowSubm}
                      onClick={handleSave}
                    >
                      Save Changes
                    </Button>
                  </div>
                  <BBPSNPSTFooter />
                </div>
              </form>
            )}
          </DrawerContent>
        </DrawerPortal>
      </Drawer>
    </div>
  );
};

export default EditProfileV2;

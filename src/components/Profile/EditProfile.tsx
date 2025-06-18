import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  Drawer,
  DrawerContent,
  DrawerHandle,
  DrawerOverlay,
  DrawerPortal,
} from "../ui/drawer";
import { useEffect, useState } from "react";
import {
  BusinessDetailsObj,
  BusinessDetailsTitle,
  DrawerFieldAllVals,
  DrawerFields,
  NonModifiableFieldNames,
  RadioFields,
  REGEX_PATTERN,
} from "@/constants/ProfileBusinessDetalis";
import { Label } from "recharts";
import TextInputForm from "./TextInputForm";
import DrawerInputForm from "./DrawerInputForm";
import { Button } from "@/components/ui/button";
import RadioInputForm from "./RadioInputForm";

const EditProfile = ({
  drawerState,
  setDrawerState,
  editPage,
}: {
  drawerState: boolean;
  setDrawerState: (isOpen: boolean) => void;
  editPage: string;
}) => {
  const dispatch = useAppDispatch();
  const sliceName = BusinessDetailsTitle[editPage];
  const [isNotInitialized, setIsNotInitialized] = useState(true);
  const [isActionButtonClicked, setIsActionButtonClicked] = useState(false);
  const [isActionSave, setIsActionSave] = useState(false);
  // const [openModal, setOpenModal] = useState(true)
  // const [initialPanValues, setInitialPanValues] = useState(null);
  let slicePanValues = useAppSelector(
    (state) => state.onboarding.panValidation
  );

  console.log(
    "-----------------------------&&&&&&&&&&&&&&&&&& sliceName",
    sliceName
  );

  const initialFormValus = useAppSelector(
    (state) => state.onboarding[sliceName]
  );

  console.log(
    "----------------------------- initialFormValus",
    initialFormValus
  );

  const [formValues, setFormValues] = useState({ ...initialFormValus });
  const [notShowSubm, setNotShowSubm] = useState(true);
  const [error, setError] = useState([]);

  // if (BusinessDetailsTitle[editPage] == "businessIdentifier") {
  //   slicePanValues = useAppSelector(
  //     (state) => state.onboarding.panValidation
  //   );
  // }

  console.log("-----------------------------------formValus ", formValues);

  useEffect(() => {
    if (isNotInitialized && initialFormValus) {
      if (BusinessDetailsTitle[editPage] == "businessIdentifier") {
        // setInitialPanValues(slicePanValues)
        const updatedFormValues = {
          panNumber: slicePanValues.panNumber,
          nameOnCard: slicePanValues.nameOnCard,
          ...initialFormValus,
        };
        console.log();
        setFormValues(updatedFormValues);
        setIsNotInitialized(false);
      } else {
        setFormValues(initialFormValus);
        setIsNotInitialized(false);
      }
    }
  }, [isNotInitialized, initialFormValus]);

  useEffect(() => {
    setIsNotInitialized(true);
  }, [editPage]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNotShowSubm(true);
    setFormValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // useEffect(() => {
  //   if(!openModal){
  //     setOpenModal(true)
  //   }
  // },[openModal])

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

  const handleDrawerChange = (value: string) => {
    if (value == "selectedAddressType") {
      setError((preValu) =>
        preValu.filter((valu) => valu != "selectedAddressType")
      );
    } else {
      setError((preValu) => preValu.filter((valu) => valu != "selectedState"));
    }
  };

  const handleBack = () => {
    setIsActionButtonClicked((preValu) => !preValu);
    setIsActionSave(false);
  };

  const handleSave = () => {
    setIsActionButtonClicked((preValu) => !preValu);
    setIsActionSave(true);
  };

  const handleContinue = () => {
    if (isActionSave) {
    } else {
      setFormValues(initialFormValus);
      setIsActionButtonClicked(false);
      // setOpenModal(false)
      setDrawerState(false);
    }
  };

  const handleCose = () => {
    console.log("------------------------running");
    setIsActionButtonClicked(false);
    // setOpenModal(true)
  };

  const formFields = Object.keys(formValues).reduce(
    (tempObj, currValu, index) => {
      console.log("-------------################### currValu", currValu);
      // let isDisabled;
      if (NonModifiableFieldNames.includes(currValu)) {
        const isDisabled = currValu + "isDisabled";
        tempObj[isDisabled] = true;
      } else {
        const isDisabled = currValu + "isDisabled";
        tempObj[isDisabled] = false;
      }
      const label = currValu + "label";
      const pattern = currValu + "pattern";
      tempObj[label] = BusinessDetailsObj[currValu];
      tempObj[pattern] = REGEX_PATTERN[currValu]
        ? REGEX_PATTERN[currValu]
        : null;
      return tempObj;
    },
    {}
  );

  const handleRadioChange = (valu: string) => {
    setFormValues((prev) => ({
      ...prev,
      b2bId: prev.b2bId.map((stValu) =>
        stValu.b2bId == valu
          ? { ...stValu, default: true }
          : { ...stValu, default: false }
      ),
    }));
  };

  console.log(
    "------------------------****************** formFields",
    formFields
  );

  if (editPage == "Business Details") {
    console.log(
      "-------------------------------------------############# formsArray",
      formValues.b2bId
    );
  }

  const formsMap = Object.keys(formValues).map((key) =>
    DrawerFields.includes(key) ? (
      <DrawerInputForm
        selectedValueType={formValues[key]}
        setSelectedValueType={(newValu) =>
          setFormValues((preValu) => ({ ...preValu, [key]: newValu }))
        }
        allValueType={DrawerFieldAllVals[key]}
        handleDrawerChange={handleDrawerChange}
        label={formFields[key + "label"]}
      />
    ) : RadioFields.includes(key) ? (
      <RadioInputForm
        selectedValue={
          formValues[key] != ""
            ? formValues[key].find((valu) => valu.default == true).b2bId
            : ""
        }
        setSelectedValue={handleRadioChange}
        b2bIds={
          formValues[key] != "" ? formValues[key].map((valu) => valu.b2bId) : ""
        }
      />
    ) : key != "businessId" ? (
      <TextInputForm
        formValu={formValues[key]}
        handleInputChange={handleInputChange}
        isError={isError}
        removError={removError}
        label={formFields[key + "label"]}
        pattern={formFields[key + "pattern"]}
        name={key}
        isDisabled={formFields[key + "isDisabled"]}
      />
    ) : null
  );

  let displayContent = isActionSave
    ? "You're about to save your changes. Continue?"
    : "Do you want to exit without saving your changes?";

  console.log("---------------------################## formsMap", formsMap);

  return (
    <Drawer
      open={drawerState}
      onOpenChange={setDrawerState}
      onClose={handleCose}
    >
      <DrawerPortal>
        <DrawerOverlay />
        <DrawerHandle />
        <DrawerContent>
          {isActionButtonClicked ? (
            <form>
              <p>{displayContent}</p>
              <div className="flex gap-4 px-5 py-2 self-center bg-white border border-white justify-center w-full">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="flex-1 text-[#222] border-[#e1e1e1] bg-[#fff]"
                  onClick={handleBack}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="lg"
                  className="flex-1 bg-[#09A0DC] hover:bg-[#1eaedb] text-white font-semibold"
                  disabled={error.length > 0 && notShowSubm}
                  onClick={handleContinue}
                >
                  Continue
                </Button>
              </div>
            </form>
          ) : (
            <form>
              {...formsMap}
              <div className="flex gap-4 px-5 py-2 self-center bg-white border border-white justify-center w-full">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="flex-1 text-[#222] border-[#e1e1e1] bg-[#fff]"
                  onClick={handleBack}
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  size="lg"
                  className="flex-1 bg-[#09A0DC] hover:bg-[#1eaedb] text-white font-semibold"
                  disabled={error.length > 0 && notShowSubm}
                  onClick={handleSave}
                >
                  Save Changes
                </Button>
              </div>
            </form>
          )}
        </DrawerContent>
      </DrawerPortal>
    </Drawer>
  );
};

export default EditProfile;

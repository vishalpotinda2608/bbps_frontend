import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  Drawer,
  DrawerContent,
  DrawerOverlay,
  DrawerPortal,
} from "../ui/drawer";
import { useEffect, useState } from "react";
import {
  BusinessDetailsObj,
  BusinessDetailsTitle,
  DrawerFieldAllVals,
  DrawerFields,
  REGEX_PATTERN,
} from "@/constants/ProfileBusinessDetalis";
import { Label } from "recharts";
import TextInputForm from "./TextInputForm";
import DrawerInputForm from "./DrawerInputForm";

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

  console.log("-----------------------------------formValus ", formValues);

  useEffect(() => {
    if (isNotInitialized && initialFormValus) {
      setFormValues(initialFormValus);
      setIsNotInitialized(false);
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

  const formFields = Object.keys(formValues).reduce(
    (tempObj, currValu, index) => {
      console.log("-------------################### currValu", currValu);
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

  console.log(
    "------------------------****************** formFields",
    formFields
  );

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
    ) : (
      <TextInputForm
        formValu={formValues[key]}
        handleInputChange={handleInputChange}
        isError={isError}
        removError={removError}
        label={formFields[key + "label"]}
        pattern={formFields[key + "pattern"]}
        name={key}
      />
    )
  );

  console.log("---------------------################## formsMap", formsMap);

  return (
    <Drawer open={drawerState} onOpenChange={setDrawerState}>
      <DrawerPortal>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerContent>
            <form>{...formsMap}</form>
          </DrawerContent>
        </DrawerContent>
      </DrawerPortal>
    </Drawer>
  );
};

export default EditProfile;

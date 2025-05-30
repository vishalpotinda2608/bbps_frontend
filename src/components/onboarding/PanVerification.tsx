// import { ValidatedInput } from "../ui/validated-input";
// import { useEffect, useState } from "react";
// import { CircleCheckBig, Loader2 } from "lucide-react";
// import { PAN_REGEX } from "@/constants/regex";
// import onBoardingService from "@/services/api/onBoardingService";
// import React from "react";
// import { useAppDispatch, useAppSelector } from "@/store/hooks";
// import { setPanNumber, setPanVerified } from "@/store/slices/onboardingSlice";

// const requiredVals = ["pan"];

// const PanVerification = ({ onPanVerified }) => {
//   const {isPanVerified} = useAppSelector((state) => state.onboarding)
//   const {panValidation} = useAppSelector((state) => state.onboarding)
//   const dispatch = useAppDispatch();
//   const [pan, setPan] = useState(panValidation.panNumber);
//   const [isVerified, setIsVerified] = useState(isPanVerified);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = React.useState([]);

//   const isError = (fieldName: string) => {
//     if (!error.find((val) => val == fieldName)) {
//       setError((prevVal) => [...prevVal, fieldName]);
//     }
//   };

//   const removError = (fileName: string) => {
//     if (error.find((val) => val == fileName)) {
//       setError((preVal) => preVal.filter((val) => val != fileName));
//     }
//   };

//   useEffect(() => {
//     if (pan == "") {
//       setError(() => requiredVals.filter((valu) => pan == ""));
//     }
//   }, []);
  
//   const onEnter = (event) => {
//     if(event.key == 'Enter'){
//       event.preventDefault();
//     }
//   }

//   const handlePanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value.toUpperCase();
//     setPan(value);

//     if (value.length === 10) {
//       const isValid = PAN_REGEX.test(value);
//       if (isValid) {
//         setIsLoading(true);
//         setTimeout(() => {
//           setIsVerified(true);
//           setIsLoading(false);
//           onPanVerified(isValid,value);
//           dispatch(setPanNumber(value))
//           dispatch(setPanVerified(true))
//           console.log("PAN Verified:", value);
//         }, 1500);
//       } else {
//         console.log("Invalid PAN format");
//       }
//     } else {
//       setIsVerified(false);
//       dispatch(setPanVerified(false))
//     }
//   };

//   return (
//     <div>
//       <label className="block mb-1 text-[15px] font-semibold">
//         PAN
//         <span className="text-[#ea384c] ml-1">*</span>
//       </label>
//       <div className="relative flex">
//         <ValidatedInput
//           className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
//           placeholder="Please Enter PAN"
//           id="panElement"
//           value={pan}
//           onChange={handlePanChange}
//           required
//           disabled={isVerified || isLoading}
//           pattern={PAN_REGEX.source}
//           errorMessages={{
//             required: "PAN is required",
//             pattern: "Please enter a valid PAN (e.g., AAAAA9999A)",
//           }}
//           maxLength={10}
//           onKeyDown={onEnter}
//           addError={isError}
//           removErr={removError}
//         />
//         {isLoading && (
//           <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//             <Loader2 className="h-5 w-5 animate-spin text-[#09A0DC]" />
//           </div>
//         )}
//       </div>
//       {isVerified && (
//         <p className="ml-2 flex jus text-sm text-green-600">
//           <CircleCheckBig size={14} className="mr-1 mt-1" />
//           Verified
//         </p>
//       )}
//     </div>
//   );
// };

// export default PanVerification;

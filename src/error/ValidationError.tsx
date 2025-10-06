import { Check, X } from "lucide-react";
import { useEffect, useRef } from "react";
// import { crossIcon } from "../assets/cross-svgrepo-com.svg"

const ValidationErrorModal = ({
  title,
  errorMessage,
  open,
  clearError,
  success,
}) => {
  const dialog = useRef(null);
  useEffect(() => {
    if (open) {
      dialog.current.show();
    } else {
      dialog.current.close();
    }
  }, [open]);

  const closeDialog = () => {
    dialog.current.close();
    clearError();
  };

  return (
    <dialog ref={dialog} onCancel={closeDialog}>
      <div
        className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-md bg-[#fff] text-gray-800 border-l-[16px] ${
          success ? "border-green-500" : "border-red-500"
        } p-2 flex items-start gap-3 rounded-[12px] shadow-lg animate-slide-in-down`}
        role="alert"
      >
        <div className="flex-shrink-0 self-center mt-1">
          <div
            className={`w-8 h-8 ${
              success ? "bg-green-500 " : "bg-red-500 "
            }rounded-full flex items-center justify-center`}
          >
            {success ? (
              <Check className="text-white w-6 h-6" />
            ) : (
              <X className="text-white w-6 h-6" />
            )}
          </div>
        </div>
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <p className="text-sm">{title}</p>
            <p className="text-sm mt-1">{errorMessage}</p>
          </div>
          {/* <button
            onClick={closeDialog}
            className="ml-4 px-4 py-2 bg-white text-red rounded-l-full rounded-r-full shadow-md hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500"
            aria-label="Close"
          >
            {crossIcon}
          </button> */}
          <div className="self-end">
            <X size={16} onClick={closeDialog} className="absolute top-2 right-2" />
          </div>
        </div>
      </div>
    </dialog>
  );
};

export default ValidationErrorModal;

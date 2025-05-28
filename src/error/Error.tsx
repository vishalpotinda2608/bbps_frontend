import { X } from "lucide-react";
import { useEffect, useRef } from "react";
// import { crossIcon } from "../assets/cross-svgrepo-com.svg"

const ErrorModal = ({title ,errorMessage, open, clearError }) => {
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
  };

  return (
    <dialog ref={dialog} onCancel={closeDialog}>
      <div
        className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-md px-6 py-4 bg-red-200 text-red-500 rounded-lg shadow-lg animate-slide-in-down"
        role="alert"
      >
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <p className="text-lg font-semibold">{title}</p>
            <p className="text-sm mt-1">{errorMessage}</p>
          </div>
          {/* <button
            onClick={closeDialog}
            className="ml-4 px-4 py-2 bg-white text-red rounded-l-full rounded-r-full shadow-md hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500"
            aria-label="Close"
          >
            {crossIcon}
          </button> */}
          <X onClick={closeDialog}/>
        </div>
      </div>
    </dialog>
  );
};

export default ErrorModal;

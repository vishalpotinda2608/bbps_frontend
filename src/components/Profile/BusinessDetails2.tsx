import { BusinessDetailsObj } from "@/constants/ProfileBusinessDetalis";

const BusinessDetails2 = ({
  // handlers,
  displayDetails,
}: // onTouchStart,
// onTouchMove,
// onTouchEnd,
// onMouseDown,
// handleMouseMove,
// isDragging,
// onMouseUp,
// onMouseLeave,
// isTransitioning
{
  // handlers: any;
  displayDetails: any;
  // isDragging: any;
  // isTransitioning: any;
  // onTouchStart: (e) => void;
  // onTouchMove: (e) => void;
  // onTouchEnd: (e) => void;
  // onMouseDown: (e) => void;
  // handleMouseMove: (e) => void;
  // onMouseUp: (e) => void;
  // onMouseLeave: (e) => void;
}) => {
  const labels = Object.keys(displayDetails);
  console.log(
    "---------------------------------this is custom ",
    displayDetails
  );

  return (
    <div
      // onTouchStart={onTouchStart}
      // onTouchMove={onTouchMove}
      // onTouchEnd={onTouchEnd}
      // onMouseDown={onMouseDown}
      // onMouseMove={isDragging ? handleMouseMove : undefined}
      // onMouseUp={onMouseUp}
      // onMouseLeave={onMouseLeave}
      // FIXME:
      // className="p-4 bg-[#E6F7FC] rounded-[9px]"

      className="min-w-full h-full overflow-y-auto bg-[#E6F7FC] rounded-[9px] py-2 flex flex-col select-none"

      // {...handlers}
    >
      {labels.map((valu, index) => (
        <div>
          {valu == "priDocumentType" ? (
            <div className="mt-2">
              <p className="font-medium px-4">Primary Business Identifier</p>
            </div>
          ) : null}
          {valu == "othDocumentType" ? (
            <div className="mt-2">
              <p className="font-medium px-4">Other Business Identifier</p>
            </div>
          ) : null}
          <div
            // className="grid grid-cols-2 gap-y-4 mt-2 select-none transition-all duration-300 ease-out ${
            // isTransitioning ? 'opacity-50 scale-95' : 'opacity-100 scale-100 px-4'"
            className="grid grid-cols-2 gap-y-4 mt-2 select-none transition-all duration-300 ease-out px-4"
            key={valu}
          >
            {/* {valu == "priDocumentType" ? (
              <div>
                <p className="col-span-2 font-medium">
                  Primary Business Identifier
                </p>
              </div>
            ) : null}
            {valu == "othDocumentType" ? (
              <div>
                <p className="font-medium col-span-2">
                  Other Business Identifier
                </p>
              </div>
            ) : null} */}
            <div>
              <p className="text-gray-600 text-sm">
                {BusinessDetailsObj[valu]}
              </p>
            </div>
            <div>
              <p className="font-medium pr-2">
                {displayDetails[valu] || "Handloom Gifts Business"}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BusinessDetails2;

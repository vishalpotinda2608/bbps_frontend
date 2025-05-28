import arrowSvg from "../../assets/arrow-down-filled-triangle-svgrepo-com.svg";
import DownCaretIcon from "./down-caret";

const CustomDropDown = ({
  dropDownDisplay,
  handleDropDown,
  dropDownValue,
  dummy_li,
  handleClcik,
  dropDownName,
}: {
  dropDownDisplay: boolean;
  handleDropDown: (label: string) => void;
  dropDownValue: string;
  dummy_li: any;
  handleClcik: (valu: string, key: string) => void;
  dropDownName: string;
}) => {
  return (
    <div
      id="elementChange"
      style={{
        position: "relative",
      }}
    >
      <button
        className={`bg-[var(--color-neutral-100)] hover:bg-[var(--color-neutral-200)] text-[var(--color-text)] text-base border-none w-[27px] h-[48px] ${
          dropDownDisplay
            ? "rounded-tr-[9px] rounded-tl-[9px]"
            : "rounded-[9px]"
        } m-0 flex justify-center items-center`}
        type="button"
        onClick={() => handleDropDown(dropDownName)}
      >
        {dropDownValue != "" ? (
          `${dropDownValue}`
        ) : (
          // <img src={arrowSvg} className="w-[60%] text-blue-500"></img>
          <DownCaretIcon padding={false}/>
        )}
      </button>
      {dropDownDisplay && (
        <ul
          className={`bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none h-[48px] m-0 flex-col justify-center items-center`}
          style={{
            position: "absolute",
            bottom: -47,
            // background: "green",
            // padding: 10,
          }}
        >
          {dummy_li.map((valu) => (
            <li
              className={`bg-[var(--color-neutral-100)] hover:bg-[var(--color-neutral-200)] text-[var(--color-text)] text-base border-none w-[27px] ${
                dummy_li[dummy_li.length - 1] == valu &&
                "rounded-br-[9px] rounded-bl-[9px]"
              } text-center`}
              key={valu}
              onClick={() => handleClcik(valu, dropDownName)}
            >
              {valu}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CustomDropDown;

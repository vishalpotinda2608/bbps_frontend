import { BHARAT_CONNECT_1, POWERDBY_NPST_BLACK } from "@/constants/images";

const BBPSNPSTFooter = ({
  fixed = true,
}: {
  fixed?: boolean;
} = {}) => {
  return (
    <div
      className={`flex p-3 w-full items-center justify-center space-x-6 ${
        fixed
          ? "fixed bottom-0 left-0 right-0 mt-4 bg-[#79D0B7]"
          : "mt-2 bg-transparent"
      }`}
    >
      <img src={BHARAT_CONNECT_1} alt="Bharat Connect" className="h-7 w-auto" />
      <img src={POWERDBY_NPST_BLACK} alt="NPST" className="h-7 w-auto" />
    </div>
  );
};

export default BBPSNPSTFooter;

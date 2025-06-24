import { EMPTY_DATA } from "@/constants/images";

const Empty = () => {
  return (
    <div className="flex justify-center items-center h-[40vh]">
      <img src={EMPTY_DATA} className=" w-20 h-20" />
    </div>
  );
};

export default Empty;

import { forwardRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CALENDER, RELOAD_ICON, SEARCH_ICON } from "@/constants/images";
import { Calendar, RefreshCw, Search, ChevronLeft } from "lucide-react";

interface SearchBoxProps {
  onCalanderClick?: () => void;
  onReload: () => void;
}

// const SearchBox = forwardRef<HTMLInputElement, SearchBoxProps>(
//   function SearchBox({ onCalanderClick, onReload }, ref) {
//     return (
//       <div className="relative flex justify-between mb-4 gap-2 absolute">
//         <div
//           className="relative flex-1 "
//           style={{
//             border: "1px solid #9A9CB2",
//             borderRadius: "10px",
//             overflow: "hidden",
//           }}
//         >
//           <img
//             src={SEARCH_ICON}
//             className="absolute left-3 top-1/2 transform -translate-y-1/2  w-5 h-5"
//           />
//           <Input
//             className="pl-10 bg-gray-50"
//             placeholder="Search Invoice Number"
//             ref={ref}
//           />
//         </div>
//         <div className="ml-1">
//           <Button variant="link" size="icon" onClick={onCalanderClick}>
//             <img src={CALENDER} className="h-5 w-5 text-[#09A0DC]" />
//           </Button>
//           <Button variant="link" size="icon">
//             <img
//               src={RELOAD_ICON}
//               className="h-5 w-5 text-[#09A0DC]"
//               onClick={onReload}
//             />
//           </Button>
//         </div>
//       </div>
//     );
//   }
// );

const SearchBox = forwardRef<HTMLInputElement, SearchBoxProps>(
  function SearchBox({ onCalanderClick, onReload }, ref) {
    // return (
    //   <div className="px-4 mb-4">
    //     <div className="flex items-center gap-2">
    //       <div className="flex-1 bg-white rounded-lg px-4 py-3 flex items-center active:bg-gray-50 transition-colors">
    //         <input
    //           type="text"
    //           placeholder="Search Invoice"
    //           className="flex-1 outline-none text-gray-400 text-sm bg-transparent"
    //           ref={ref}
    //         />
    //         {/* <Search className="w-5 h-5 text-teal-700" /> */}
    //         <img
    //           src={SEARCH_ICON}
    //           // className="absolute left-3 top-1/2 transform -translate-y-1/2  w-5 h-5"
    //           className="w-5 h-5 text-teal-700"
    //         />
    //       </div>
    //       {/* <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center"> */}
    //       <Button
    //         variant="link"
    //         size="icon"
    //         onClick={onCalanderClick}
    //         className="w-12 h-12 bg-white rounded-lg flex items-center justify-center active:bg-gray-50 transition-colors"
    //       >
    //         <img src={CALENDER} className="w-6 h-6 text-teal-700" />
    //       </Button>
    //       {/* </div> */}
    //       {/* <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center"> */}
    //       <Button
    //         variant="link"
    //         size="icon"
    //         className="w-12 h-12 bg-white rounded-lg flex items-center justify-center active:bg-gray-50 transition-colors"
    //       >
    //         <img
    //           src={RELOAD_ICON}
    //           className="w-6 h-6 text-teal-700"
    //           onClick={onReload}
    //         />
    //       </Button>
    //       {/* </div> */}
    //     </div>
    //   </div>
    // );
    return (
      <div className="px-2 pt-2 bg-[#13666B]">
        <div className="flex items-center gap-2">
          <div className="flex-1 ml-2 bg-[#fff] rounded-[12px] px-4 py-3 flex items-center active:bg-gray-50 transition-colors">
            <input
              type="text"
              placeholder="Search Invoice"
              className="flex-1 outline-none text-gray-400 text-sm bg-transparent"
              ref={ref}
            />
            <Search className="w-5 h-5 text-teal-700" />
          </div>

          <div className="flex justify-between items-center ">
            <Button
              variant="link"
              size="icon"
              onClick={onCalanderClick}
              className="p-0 h-7 w-7 ml-4"
            >
              <img src={CALENDER} className="h-7 w-7 " />
            </Button>
            <Button
              onClick={onReload}
              variant="link"
              size="icon"
              className="ml-2"
            >
              <img src={RELOAD_ICON} className="h-6 w-6 text-[#09A0DC]" />
            </Button>
          </div>
        </div>
      </div>
    );
  }
);

export default SearchBox;

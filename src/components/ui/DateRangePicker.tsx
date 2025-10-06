// import React, { useState, useCallback } from "react";
// import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";

interface SelectedRange {
  start: string;
  end: string;
}

// const DateRangePicker = ({
//   handleDateSelectionDone,
//   handleCalanderClose,
// }: {
//   handleDateSelectionDone: (valu: SelectedRange) => void;
//   handleCalanderClose: () => void;
// }) => {
//   const [currentMonth, setCurrentMonth] = useState(new Date(2025, 7)); // August 2025
//   const [selectedRange, setSelectedRange] = useState({
//     start: null,
//     end: null,
//   });
//   const [hoverDate, setHoverDate] = useState(null);
//   const [view, setView] = useState("days"); // 'days', 'months', 'years'

//   const months = [
//     "January",
//     "February",
//     "March",
//     "April",
//     "May",
//     "June",
//     "July",
//     "August",
//     "September",
//     "October",
//     "November",
//     "December",
//   ];

//   const weekdays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

//   const getDaysInMonth = (date) => {
//     return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
//   };

//   const getFirstDayOfMonth = (date) => {
//     const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
//     return firstDay === 0 ? 6 : firstDay - 1;
//   };

//   const isSameDay = (date1, date2) => {
//     return (
//       date1 &&
//       date2 &&
//       date1.getDate() === date2.getDate() &&
//       date1.getMonth() === date2.getMonth() &&
//       date1.getFullYear() === date2.getFullYear()
//     );
//   };

//   const isInRange = (date) => {
//     if (!selectedRange.start || !selectedRange.end) return false;
//     return date >= selectedRange.start && date <= selectedRange.end;
//   };

//   const isInHoverRange = (date) => {
//     if (!selectedRange.start || !hoverDate || selectedRange.end) return false;
//     const start = selectedRange.start;
//     const end = hoverDate;
//     return date >= Math.min(start, end) && date <= Math.max(start, end);
//   };

//   const handleDateClick = (date) => {
//     if (!selectedRange.start || selectedRange.end) {
//       setSelectedRange({ start: date, end: null });
//     } else {
//       const start = selectedRange.start;
//       const end = date;
//       setSelectedRange({
//         start: start <= end ? start : end,
//         end: start <= end ? end : start,
//       });
//     }
//   };

//   const handleDateHover = (date) => {
//     if (selectedRange.start && !selectedRange.end) {
//       setHoverDate(date);
//     }
//   };

//   const navigateMonth = (direction) => {
//     if (view === "days") {
//       setCurrentMonth(
//         (prev) => new Date(prev.getFullYear(), prev.getMonth() + direction, 1)
//       );
//     } else if (view === "months") {
//       setCurrentMonth(
//         (prev) => new Date(prev.getFullYear() + direction, prev.getMonth(), 1)
//       );
//     } else if (view === "years") {
//       setCurrentMonth(
//         (prev) =>
//           new Date(prev.getFullYear() + direction * 10, prev.getMonth(), 1)
//       );
//     }
//   };

//   const clearSelection = () => {
//     setSelectedRange({ start: null, end: null });
//     setHoverDate(null);
//   };

//   const handleCancle = () => {};

//   const formatDate = (date) => {
//     if (!date) return "";
//     return date.toLocaleDateString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//     });
//   };

//   const handleHeaderClick = () => {
//     if (view === "days") {
//       setView("months");
//     } else if (view === "months") {
//       setView("years");
//     }
//   };

//   const handleMonthSelect = (monthIndex) => {
//     setCurrentMonth(new Date(currentMonth.getFullYear(), monthIndex, 1));
//     setView("days");
//   };

//   const handleYearSelect = (year) => {
//     setCurrentMonth(new Date(year, currentMonth.getMonth(), 1));
//     setView("months");
//   };

//   const getYearRange = () => {
//     const currentYear = currentMonth.getFullYear();
//     const startYear = Math.floor(currentYear / 10) * 10;
//     return { start: startYear, end: startYear + 9 };
//   };

//   const renderDaysView = () => {
//     const daysInMonth = getDaysInMonth(currentMonth);
//     const firstDayIndex = getFirstDayOfMonth(currentMonth);
//     const days = [];

//     // Previous month's trailing days
//     const prevMonth = new Date(
//       currentMonth.getFullYear(),
//       currentMonth.getMonth() - 1,
//       1
//     );
//     const daysInPrevMonth = getDaysInMonth(prevMonth);

//     for (let i = firstDayIndex - 1; i >= 0; i--) {
//       const day = daysInPrevMonth - i;
//       const date = new Date(prevMonth.getFullYear(), prevMonth.getMonth(), day);
//       days.push(
//         <div
//           key={`prev-${day}`}
//           className="h-10 flex items-center justify-center text-gray-300 cursor-pointer hover:bg-gray-100 rounded"
//           onClick={() => handleDateClick(date)}
//           onMouseEnter={() => handleDateHover(date)}
//         >
//           {day}
//         </div>
//       );
//     }

//     // Current month's days
//     for (let day = 1; day <= daysInMonth; day++) {
//       const date = new Date(
//         currentMonth.getFullYear(),
//         currentMonth.getMonth(),
//         day
//       );
//       const isStart = isSameDay(date, selectedRange.start);
//       const isEnd = isSameDay(date, selectedRange.end);
//       const inRange = isInRange(date);
//       const inHoverRange = isInHoverRange(date);
//       const isToday = isSameDay(date, new Date());

//       let className =
//         "h-10 flex items-center justify-center cursor-pointer rounded text-sm font-medium ";

//       if (isStart || isEnd) {
//         className += "bg-blue-500 text-white ";
//       } else if (inRange || inHoverRange) {
//         className += "bg-blue-100 text-blue-700 ";
//       } else if (isToday) {
//         className += "bg-blue-50 text-blue-600 border border-blue-300 ";
//       } else {
//         className += "text-gray-700 hover:bg-gray-100 ";
//       }

//       days.push(
//         <div
//           key={day}
//           className={className}
//           onClick={() => handleDateClick(date)}
//           onMouseEnter={() => handleDateHover(date)}
//         >
//           {day}
//         </div>
//       );
//     }

//     // Next month's leading days
//     const remainingCells = 42 - days.length;
//     const nextMonth = new Date(
//       currentMonth.getFullYear(),
//       currentMonth.getMonth() + 1,
//       1
//     );

//     for (let day = 1; day <= remainingCells; day++) {
//       const date = new Date(nextMonth.getFullYear(), nextMonth.getMonth(), day);
//       days.push(
//         <div
//           key={`next-${day}`}
//           className="h-10 flex items-center justify-center text-gray-300 cursor-pointer hover:bg-gray-100 rounded"
//           onClick={() => handleDateClick(date)}
//           onMouseEnter={() => handleDateHover(date)}
//         >
//           {day}
//         </div>
//       );
//     }

//     return (
//       <>
//         {/* Weekday headers */}
//         <div className="grid grid-cols-7 gap-1 mb-2">
//           {weekdays.map((day) => (
//             <div
//               key={day}
//               className="h-8 flex items-center justify-center text-xs font-medium text-gray-500"
//             >
//               {day}
//             </div>
//           ))}
//         </div>
//         {/* Calendar grid */}
//         <div
//           className="grid grid-cols-7 gap-1"
//           onMouseLeave={() => setHoverDate(null)}
//         >
//           {days}
//         </div>
//       </>
//     );
//   };

//   const renderMonthsView = () => {
//     const currentYear = currentMonth.getFullYear();
//     const currentMonthIndex = currentMonth.getMonth();

//     return (
//       <div className="grid grid-cols-3 gap-3 p-2">
//         {months.map((month, index) => (
//           <div
//             key={month}
//             className={`h-12 flex items-center justify-center cursor-pointer rounded text-sm font-medium transition-colors ${
//               index === currentMonthIndex
//                 ? "bg-blue-500 text-white"
//                 : "text-gray-700 hover:bg-gray-100"
//             }`}
//             onClick={() => handleMonthSelect(index)}
//           >
//             {month}
//           </div>
//         ))}
//       </div>
//     );
//   };

//   const renderYearsView = () => {
//     const { start, end } = getYearRange();
//     const currentYear = currentMonth.getFullYear();
//     const years = [];

//     for (let year = start; year <= end; year++) {
//       years.push(
//         <div
//           key={year}
//           className={`h-12 flex items-center justify-center cursor-pointer rounded text-sm font-medium transition-colors ${
//             year === currentYear
//               ? "bg-blue-500 text-white"
//               : "text-gray-700 hover:bg-gray-100"
//           }`}
//           onClick={() => handleYearSelect(year)}
//         >
//           {year}
//         </div>
//       );
//     }

//     // Add the final year (2030 in the first decade)
//     if (end < start + 9) {
//       years.push(
//         <div
//           key={end + 1}
//           className={`h-12 flex items-center justify-center cursor-pointer rounded text-sm font-medium transition-colors ${
//             end + 1 === currentYear
//               ? "bg-blue-500 text-white"
//               : "text-gray-700 hover:bg-gray-100"
//           }`}
//           onClick={() => handleYearSelect(end + 1)}
//         >
//           {end + 1}
//         </div>
//       );
//     }

//     return <div className="grid grid-cols-3 gap-3 p-2">{years}</div>;
//   };

//   const getHeaderText = () => {
//     if (view === "days") {
//       return `${months[currentMonth.getMonth()]} ${currentMonth.getFullYear()}`;
//     } else if (view === "months") {
//       return currentMonth.getFullYear();
//     } else {
//       const { start, end } = getYearRange();
//       return `${start} — ${end}`;
//     }
//   };

//   // const handleOkClick = () => {
//   //   setSelectedDateRange(selectedRange)
//   //   handleCalanderClose()
//   // }

//   return (
//     <div className="max-w-md mx-auto p-6 bg-[#fff]">
//       <div className="bg-[#fff] rounded-lg shadow-lg border border-gray-200 p-4">
//         {/* Header */}
//         <div className="flex items-center justify-between mb-4">
//           <button
//             onClick={() => navigateMonth(-1)}
//             className="p-2 hover:bg-gray-100 rounded-full"
//           >
//             <ChevronLeft className="w-4 h-4 text-gray-600" />
//           </button>

//           <button
//             onClick={handleHeaderClick}
//             className="text-lg font-semibold text-gray-800 hover:bg-gray-100 px-3 py-1 rounded transition-colors"
//           >
//             {getHeaderText()}
//           </button>

//           <button
//             onClick={() => navigateMonth(1)}
//             className="p-2 hover:bg-gray-100 rounded-full"
//           >
//             <ChevronRight className="w-4 h-4 text-gray-600" />
//           </button>
//         </div>

//         {/* Dynamic content based on view */}
//         <div className="min-h-[280px]">
//           {view === "days" && renderDaysView()}
//           {view === "months" && renderMonthsView()}
//           {view === "years" && renderYearsView()}
//         </div>

//         {/* Selected range display - only show in days view */}
//         {view === "days" && (
//           <div className="mt-4 p-3 bg-gray-50 rounded-lg">
//             <div className="flex items-center gap-2 text-sm">
//               <Calendar className="w-4 h-4 text-gray-500" />
//               <span className="font-medium text-gray-700">Selected Range:</span>
//             </div>

//             {selectedRange.start && selectedRange.end ? (
//               <div className="mt-2 text-sm">
//                 <span className="text-gray-600">
//                   {formatDate(selectedRange.start)} -{" "}
//                   {formatDate(selectedRange.end)}
//                 </span>
//                 <button
//                   onClick={clearSelection}
//                   className="ml-3 px-2 py-1 text-xs bg-red-100 text-red-600 rounded hover:bg-red-200"
//                 >
//                   Clear
//                 </button>
//               </div>
//             ) : selectedRange.start ? (
//               <div className="mt-2 text-sm text-gray-500">
//                 Start: {formatDate(selectedRange.start)} (select end date)
//               </div>
//             ) : (
//               <div className="mt-2 text-sm text-gray-500">
//                 Click on a date to start selecting a range
//               </div>
//             )}
//           </div>
//         )}

//         {/* Action Buttons */}
//         <div className="flex justify-end gap-3 mt-4 pt-3 border-t border-gray-200">
//           <button
//             onClick={handleCalanderClose}
//             className="px-4 py-2 text-sm font-medium text-gray-700 bg-[#fff] border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={() => {
//               if (selectedRange.start && selectedRange.end) {
//                 alert(
//                   `Selected range: ${formatDate(
//                     selectedRange.start
//                   )} to ${formatDate(selectedRange.end)}`
//                 );
//                 handleDateSelectionDone(selectedRange)
//               } else {
//                 alert("Please select a complete date range before confirming.");
//               }
//             }}
//             disabled={!selectedRange.start || !selectedRange.end}
//             className={`px-4 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
//               selectedRange.start && selectedRange.end
//                 ? "text-white bg-blue-600 hover:bg-blue-700"
//                 : "text-gray-400 bg-gray-200 cursor-not-allowed"
//             }`}
//           >
//             OK
//           </button>
//         </div>
//       </div>

//       {/* Instructions */}
//       <div className="mt-4 p-4 bg-blue-50 rounded-lg">
//         <h3 className="font-medium text-blue-900 mb-2">How to use:</h3>
//         <ul className="text-sm text-blue-700 space-y-1">
//           <li>• Click the header to switch between day/month/year views</li>
//           <li>• Use arrow buttons to navigate</li>
//           <li>• Select dates to create a range (in day view)</li>
//           <li>• Hover over dates to preview the range</li>
//           <li>• Click "OK" to confirm or "Cancel" to reset</li>
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default DateRangePicker;

import React, { useState, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, Calendar, X } from "lucide-react";

const DateRangePicker = ({
  handleDateSelectionDone,
  handleCalanderClose,
  isModalOpen,
}: {
  handleDateSelectionDone: (valu: SelectedRange) => void;
  handleCalanderClose: () => void;
  isModalOpen: boolean;
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 7)); // August 2025
  const [selectedRange, setSelectedRange] = useState({
    start: null,
    end: null,
  });
  const [tempRange, setTempRange] = useState({ start: null, end: null });
  const [hoverDate, setHoverDate] = useState(null);
  const [view, setView] = useState("days"); // 'days', 'months', 'years'
  // const [isModalOpen, setIsModalOpen] = useState(false);

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const weekdays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        handleCancel();
      }
    };

    if (isModalOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    return firstDay === 0 ? 6 : firstDay - 1;
  };

  const isSameDay = (date1, date2) => {
    return (
      date1 &&
      date2 &&
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  };

  const isInRange = (date) => {
    if (!tempRange.start || !tempRange.end) return false;
    return date >= tempRange.start && date <= tempRange.end;
  };

  const isInHoverRange = (date) => {
    if (!tempRange.start || !hoverDate || tempRange.end) return false;
    const start = tempRange.start;
    const end = hoverDate;
    return date >= Math.min(start, end) && date <= Math.max(start, end);
  };

  const handleDateClick = (date) => {
    if (!tempRange.start || tempRange.end) {
      setTempRange({ start: date, end: null });
    } else {
      const start = tempRange.start;
      const end = date;
      setTempRange({
        start: start <= end ? start : end,
        end: start <= end ? end : start,
      });
    }
  };

  const handleDateHover = (date) => {
    if (tempRange.start && !tempRange.end) {
      setHoverDate(date);
    }
  };

  const navigateMonth = (direction) => {
    if (view === "days") {
      setCurrentMonth(
        (prev) => new Date(prev.getFullYear(), prev.getMonth() + direction, 1)
      );
    } else if (view === "months") {
      setCurrentMonth(
        (prev) => new Date(prev.getFullYear() + direction, prev.getMonth(), 1)
      );
    } else if (view === "years") {
      setCurrentMonth(
        (prev) =>
          new Date(prev.getFullYear() + direction * 10, prev.getMonth(), 1)
      );
    }
  };

  const clearTempSelection = () => {
    setTempRange({ start: null, end: null });
    setHoverDate(null);
  };

  const formatDate = (date) => {
    if (!date) return "";
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // const formatDisplayDate = (date) => {
  //   if (!date) return "";
  //   return date.toLocaleDateString("en-US", {
  //     month: "2-digit",
  //     day: "2-digit",
  //     year: "numeric",
  //   });
  // };

  const handleHeaderClick = () => {
    if (view === "days") {
      setView("months");
    } else if (view === "months") {
      setView("years");
    }
  };

  const handleMonthSelect = (monthIndex) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), monthIndex, 1));
    setView("days");
  };

  const handleYearSelect = (year) => {
    setCurrentMonth(new Date(year, currentMonth.getMonth(), 1));
    setView("months");
  };

  const getYearRange = () => {
    const currentYear = currentMonth.getFullYear();
    const startYear = Math.floor(currentYear / 10) * 10;
    return { start: startYear, end: startYear + 9 };
  };

  // const openModal = () => {
  //   setIsModalOpen(true);
  //   setTempRange({ ...selectedRange });
  //   setView("days");
  // };

  // const handleOK = () => {
  //   if (tempRange.start && tempRange.end) {
  //     setSelectedRange({ ...tempRange });
  //     setIsModalOpen(false);
  //   }
  // };

  const handleOkClick = () => {
    if (tempRange.start && tempRange.end) {
      setSelectedRange({ ...tempRange });
      handleDateSelectionDone({ start: tempRange.start, end: tempRange.end });
      // handleCalanderClose();
    }
  };

  const handleCancel = () => {
    setTempRange({ start: null, end: null });
    setHoverDate(null);
    // setIsModalOpen(false);
    handleCalanderClose();
  };

  const renderDaysView = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDayIndex = getFirstDayOfMonth(currentMonth);
    const days = [];

    // Previous month's trailing days
    const prevMonth = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() - 1,
      1
    );
    const daysInPrevMonth = getDaysInMonth(prevMonth);

    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const day = daysInPrevMonth - i;
      const date = new Date(prevMonth.getFullYear(), prevMonth.getMonth(), day);
      days.push(
        <div
          key={`prev-${day}`}
          className="h-10 flex items-center justify-center text-gray-300 cursor-pointer hover:bg-gray-100 rounded"
          onClick={() => handleDateClick(date)}
          onMouseEnter={() => handleDateHover(date)}
        >
          {day}
        </div>
      );
    }

    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth(),
        day
      );
      const isStart = isSameDay(date, tempRange.start);
      const isEnd = isSameDay(date, tempRange.end);
      const inRange = isInRange(date);
      const inHoverRange = isInHoverRange(date);
      const isToday = isSameDay(date, new Date());

      let className =
        "h-10 flex items-center justify-center cursor-pointer rounded text-sm font-medium ";

      if (isStart || isEnd) {
        className += "bg-blue-500 text-white ";
      } else if (inRange || inHoverRange) {
        className += "bg-blue-100 text-blue-700 ";
      } else if (isToday) {
        className += "bg-blue-50 text-blue-600 border border-blue-300 ";
      } else {
        className += "text-gray-700 hover:bg-gray-100 ";
      }

      days.push(
        <div
          key={day}
          className={className}
          onClick={() => handleDateClick(date)}
          onMouseEnter={() => handleDateHover(date)}
        >
          {day}
        </div>
      );
    }

    // Next month's leading days
    const remainingCells = 42 - days.length;
    const nextMonth = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() + 1,
      1
    );

    for (let day = 1; day <= remainingCells; day++) {
      const date = new Date(nextMonth.getFullYear(), nextMonth.getMonth(), day);
      days.push(
        <div
          key={`next-${day}`}
          className="h-10 flex items-center justify-center text-gray-300 cursor-pointer hover:bg-gray-100 rounded"
          onClick={() => handleDateClick(date)}
          onMouseEnter={() => handleDateHover(date)}
        >
          {day}
        </div>
      );
    }

    return (
      <>
        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-1 mb-2 ">
          {weekdays.map((day) => (
            <div
              key={day}
              className="h-8 flex items-center justify-center text-xs font-medium text-gray-500"
            >
              {day}
            </div>
          ))}
        </div>
        {/* Calendar grid */}
        <div
          className="grid grid-cols-7 gap-1"
          onMouseLeave={() => setHoverDate(null)}
        >
          {days}
        </div>
      </>
    );
  };

  const renderMonthsView = () => {
    const currentYear = currentMonth.getFullYear();
    const currentMonthIndex = currentMonth.getMonth();

    return (
      <div className="grid grid-cols-3 gap-3 p-2">
        {months.map((month, index) => (
          <div
            key={month}
            className={`h-12 flex items-center justify-center cursor-pointer rounded text-sm font-medium transition-colors ${
              index === currentMonthIndex
                ? "bg-blue-500 text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`}
            onClick={() => handleMonthSelect(index)}
          >
            {month}
          </div>
        ))}
      </div>
    );
  };

  const renderYearsView = () => {
    const { start, end } = getYearRange();
    const currentYear = currentMonth.getFullYear();
    const years = [];

    for (let year = start; year <= end; year++) {
      years.push(
        <div
          key={year}
          className={`h-12 flex items-center justify-center cursor-pointer rounded text-sm font-medium transition-colors ${
            year === currentYear
              ? "bg-blue-500 text-white"
              : "text-gray-700 hover:bg-gray-100"
          }`}
          onClick={() => handleYearSelect(year)}
        >
          {year}
        </div>
      );
    }

    return <div className="grid grid-cols-3 gap-3 p-2">{years}</div>;
  };

  const getHeaderText = () => {
    if (view === "days") {
      return `${months[currentMonth.getMonth()]} ${currentMonth.getFullYear()}`;
    } else if (view === "months") {
      return currentMonth.getFullYear();
    } else {
      const { start, end } = getYearRange();
      return `${start} — ${end}`;
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-[#fff]">
      {/* Date Range Input */}
      {/* <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Date Range
        </label>
        <div 
          onClick={openModal}
          className="relative w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm cursor-pointer hover:border-gray-400 focus-within:ring-1 focus-within:ring-blue-500 focus-within:border-blue-500 bg-[#fff]"
        >
          <div className="flex items-center justify-between">
            <span className={`text-sm ${selectedRange.start && selectedRange.end ? 'text-gray-900' : 'text-gray-500'}`}>
              {selectedRange.start && selectedRange.end 
                ? `${formatDisplayDate(selectedRange.start)} - ${formatDisplayDate(selectedRange.end)}`
                : 'Select date range...'
              }
            </span>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div> */}

      {/* Modal Overlay */}
      {/* {isModalOpen && ( */}
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-screen items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black bg-opacity-25 transition-opacity"
            onClick={handleCancel}
          ></div>

          {/* Modal Content */}
          <div className="relative bg-[#fff] rounded-lg shadow-xl max-w-md w-full transform transition-all">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">
                Select Date Range
              </h3>
              <button
                onClick={handleCancel}
                className="text-gray-400 hover:text-gray-500 focus:outline-none focus:text-gray-500"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4">
              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() => navigateMonth(-1)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <ChevronLeft className="w-4 h-4 text-gray-600" />
                </button>

                <button
                  onClick={handleHeaderClick}
                  className="text-lg font-semibold text-gray-800 hover:bg-gray-100 px-3 py-1 rounded transition-colors"
                >
                  {getHeaderText()}
                </button>

                <button
                  onClick={() => navigateMonth(1)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              {/* Dynamic content based on view */}
              <div className="min-h-[280px]">
                {view === "days" && renderDaysView()}
                {view === "months" && renderMonthsView()}
                {view === "years" && renderYearsView()}
              </div>

              {/* Selected range display - only show in days view */}
              {view === "days" && (
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="font-medium text-gray-700">
                      Selected Range:
                    </span>
                  </div>

                  {tempRange.start && tempRange.end ? (
                    <div className="mt-2 text-sm">
                      <span className="text-gray-600">
                        {formatDate(tempRange.start)} -{" "}
                        {formatDate(tempRange.end)}
                      </span>
                      <button
                        onClick={clearTempSelection}
                        className="ml-3 px-2 py-1 text-xs bg-red-100 text-red-600 rounded hover:bg-red-200"
                      >
                        Clear
                      </button>
                    </div>
                  ) : tempRange.start ? (
                    <div className="mt-2 text-sm text-gray-500">
                      Start: {formatDate(tempRange.start)} (select end date)
                    </div>
                  ) : (
                    <div className="mt-2 text-sm text-gray-500">
                      Click on a date to start selecting a range
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end gap-3 p-4 border-t border-gray-200 bg-gray-50">
              <button
                onClick={handleCancel}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-[#fff] border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleOkClick}
                disabled={!tempRange.start || !tempRange.end}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                  tempRange.start && tempRange.end
                    ? "text-white bg-blue-600 hover:bg-blue-700"
                    : "text-gray-400 bg-gray-200 cursor-not-allowed"
                }`}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* )} */}

      {/* Display Selected Range */}
      {/* {selectedRange.start && selectedRange.end && (
        <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
          <h4 className="font-medium text-green-900 mb-2">Selected Date Range:</h4>
          <p className="text-green-700">
            From: <span className="font-medium">{formatDate(selectedRange.start)}</span>
          </p>
          <p className="text-green-700">
            To: <span className="font-medium">{formatDate(selectedRange.end)}</span>
          </p>
        </div>
      )} */}
    </div>
  );
};

export default DateRangePicker;

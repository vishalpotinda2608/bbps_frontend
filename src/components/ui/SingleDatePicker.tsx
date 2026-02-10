import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface Props {
  isModalOpen: boolean;
  onClose: () => void;
  onDateSelect: (date: Date) => void;
  minDate?: Date;
}

const SingleDatePicker: React.FC<Props> = ({
  isModalOpen,
  onClose,
  onDateSelect,
  minDate,
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [view, setView] = useState<"days" | "months" | "years">("days");

  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December",
  ];

  const weekdays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

  // ESC key close
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (isModalOpen) document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [isModalOpen, onClose]);

  // ---------- Date helpers (TIMEZONE SAFE) ----------
  const normalize = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate());

  const daysInMonth = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();

  const firstDayIndex = (d: Date) =>
    (new Date(d.getFullYear(), d.getMonth(), 1).getDay() + 6) % 7;

  const isSameDay = (a?: Date | null, b?: Date | null) =>
    !!a &&
    !!b &&
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear();

  const isDisabled = (date: Date) => {
    if (!minDate) return false;
    return normalize(date) < normalize(minDate);
  };

  // ---------- Navigation ----------
  const navigate = (step: number) => {
    if (view === "days")
      setCurrentMonth(d => new Date(d.getFullYear(), d.getMonth() + step, 1));
    if (view === "months")
      setCurrentMonth(d => new Date(d.getFullYear() + step, d.getMonth(), 1));
    if (view === "years")
      setCurrentMonth(d => new Date(d.getFullYear() + step * 10, d.getMonth(), 1));
  };

  const yearRange = () => {
    const y = currentMonth.getFullYear();
    const start = Math.floor(y / 10) * 10;
    return Array.from({ length: 10 }, (_, i) => start + i);
  };

  const headerText =
    view === "days"
      ? `${months[currentMonth.getMonth()]} ${currentMonth.getFullYear()}`
      : view === "months"
      ? currentMonth.getFullYear()
      : `${yearRange()[0]} - ${yearRange()[9]}`;

  // ---------- Days View ----------
  const renderDays = () => {
    const total = daysInMonth(currentMonth);
    const start = firstDayIndex(currentMonth);
    const prevMonthDays = daysInMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1),
    );

    const cells: JSX.Element[] = [];

    // Previous month filler
    for (let i = start - 1; i >= 0; i--) {
      cells.push(
        <div key={`p${i}`} className="text-gray-300 text-center text-sm">
          {prevMonthDays - i}
        </div>,
      );
    }

    // Current month days
    for (let d = 1; d <= total; d++) {
      const date = normalize(
        new Date(currentMonth.getFullYear(), currentMonth.getMonth(), d),
      );

      const active = isSameDay(date, selectedDate);
      const disabled = isDisabled(date);

      cells.push(
        <div
          key={d}
          onClick={() => !disabled && setSelectedDate(date)}
          className={`h-10 flex items-center justify-center rounded text-sm
            ${
              disabled
                ? "text-gray-300 cursor-not-allowed"
                : active
                ? "bg-[#0E7077] text-white cursor-pointer"
                : "hover:bg-[#0e7077] cursor-pointer"
            }
          `}
        >
          {d}
        </div>,
      );
    }

    return (
      <>
        <div className="grid grid-cols-7 text-xs mb-2 text-gray-500">
          {weekdays.map(d => (
            <div key={d} className="text-center">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">{cells}</div>
      </>
    );
  };

  // ---------- JSX ----------
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />

      <div className="relative bg-[#fff] w-full max-w-sm rounded-lg shadow-xl">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="font-semibold">Select Date</h3>
          <X className="cursor-pointer" onClick={onClose} />
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center p-4">
          <ChevronLeft className="cursor-pointer" onClick={() => navigate(-1)} />
          <button
            className="font-medium"
            onClick={() =>
              setView(v =>
                v === "days" ? "months" : v === "months" ? "years" : "days",
              )
            }
          >
            {headerText}
          </button>
          <ChevronRight className="cursor-pointer" onClick={() => navigate(1)} />
        </div>

        {/* Body */}
        <div className="p-4 min-h-[260px]">
          {view === "days" && renderDays()}
          {view === "months" && (
            <div className="grid grid-cols-3 gap-3">
              {months.map((m, i) => (
                <div
                  key={m}
                  className="p-3 text-center rounded hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setCurrentMonth(new Date(currentMonth.getFullYear(), i, 1));
                    setView("days");
                  }}
                >
                  {m}
                </div>
              ))}
            </div>
          )}
          {view === "years" && (
            <div className="grid grid-cols-3 gap-3">
              {yearRange().map(y => (
                <div
                  key={y}
                  className="p-3 text-center rounded hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setCurrentMonth(new Date(y, currentMonth.getMonth(), 1));
                    setView("months");
                  }}
                >
                  {y}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-4 border-t bg-gray-50">
          <button onClick={onClose} className="px-4 py-2 border rounded">
            Cancel
          </button>
          <button
            disabled={!selectedDate}
            onClick={() => selectedDate && onDateSelect(selectedDate)}
            className={`px-4 py-2 rounded text-white ${
              selectedDate ? "bg-[#0E7077]" : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleDatePicker;

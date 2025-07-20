import React from "react";
import Modal from "react-modal";
import Calendar from "react-calendar";
import { Button } from "@/components/ui/button";

interface CalendarModalProps {
  isOpenModel: boolean;
  closeModal: () => void;
  onDateSelect?: (dateRange: [Date, Date]) => void;
  // selectedDate?: Date;
  // setSelectedDate?: (date: Date) => void
}

const CalendarModal: React.FC<CalendarModalProps> = ({ isOpenModel, closeModal, onDateSelect }) => {
  const [selectedRange, setSelectedRange] = React.useState<[Date, Date] | null>(null);

  const onDateChange = (range: Date | [Date, Date]) => {
    if (Array.isArray(range) && range.length === 2) {
      setSelectedRange([range[0], range[1]]);
    } else {
      setSelectedRange(null);
    }
  };

  const handleSearch = () => {
    if (selectedRange && onDateSelect) {
      onDateSelect(selectedRange);
    }
    closeModal();
  };

  return (
    <Modal
      isOpen={isOpenModel}
      onRequestClose={closeModal}
      contentLabel="Calendar Modal"
      overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
      className="bg-white rounded-2xl shadow-xl p-6 w-80"
    >
      <Calendar
        onChange={onDateChange}
        value={selectedRange || [new Date(), new Date()]}
        selectRange={true}
        className="REACT-CALENDAR p-2 rounded-lg border-none"
      />
      {selectedRange && (
        <div className="my-2 text-sm flex items-center justify-between">
          <span>
            From: {selectedRange[0].toLocaleDateString()} To: {selectedRange[1].toLocaleDateString()}
          </span>
          <Button
            size="sm"
            className="ml-2 bg-[#09A0DC] text-white hover:bg-[#09A0DC]/90"
            onClick={handleSearch}
            disabled={!selectedRange}
          >
            Search
          </Button>
        </div>
      )}
    </Modal>
  );
};

export default CalendarModal;


import React from "react";
import Modal from "react-modal";
import { Calendar } from "./calendar";

interface CalendarModalProps {
  isOpenModel: boolean;
  closeModal: () => void;
  onDateSelect?: (date: Date) => void;
}

const CalendarModal: React.FC<CalendarModalProps> = ({ 
  isOpenModel, 
  closeModal,
  onDateSelect 
}) => {
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(new Date());

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
      if (onDateSelect) {
        onDateSelect(date);
      }
      closeModal();  // close after date selection
    }
  };

  return (
    <Modal
      isOpen={isOpenModel}
      onRequestClose={closeModal}
      contentLabel="Calendar Modal"
      overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      className="bg-white rounded-lg shadow-xl p-0 w-auto"
    >
      <Calendar
        mode="single"
        selected={selectedDate}
        onSelect={handleDateChange}
        className="REACT-CALENDAR p-2 rounded-lg border-none"
      />    
    </Modal>
  );
};

export default CalendarModal;

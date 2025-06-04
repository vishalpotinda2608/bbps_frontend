import React from "react";
import Modal from "react-modal";
import Calendar from "react-calendar";

interface CalendarModalProps {
  isOpenModel: boolean;
  closeModal: () => void;
  onDateSelect?: (date: Date) => void;
}

const CalendarModal: React.FC<CalendarModalProps> = ({ isOpenModel, closeModal, onDateSelect }) => {
  const [selectedDate, setSelectedDate] = React.useState(new Date());

  const onDateChange = (date: Date) => {
    setSelectedDate(date);
    closeModal();  // close after date selection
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
        value={selectedDate}
        className="REACT-CALENDAR p-2 rounded-lg border-none"
      />    
    </Modal>
  );
};

export default CalendarModal;

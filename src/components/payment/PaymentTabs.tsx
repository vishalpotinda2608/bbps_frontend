const PaymentTabs = ({
  currActiveTab,
  tabName,
  onClick,
}: {
  currActiveTab: string;
  tabName: string;
  onClick: (tabName: string) => void;
}) => {
  return (
    <button
      onClick={() => onClick(tabName)}
      className={`flex-1 h-full ${tabName == currActiveTab ? "border-b-4 border-[#09A0DC] font-semibold bg-transparent": "border-b-2 bg-transparent"} rounded-none`}
    >
      {tabName == "Due Invoice" ? "Payment History" : "Transaction History"}
    </button>
  );
};

export default PaymentTabs;

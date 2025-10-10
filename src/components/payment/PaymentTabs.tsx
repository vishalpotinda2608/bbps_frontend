const PaymentTabs = ({
  currActiveTab,
  tabName,
  onClick,
}: {
  currActiveTab: string;
  tabName: string;
  onClick: (tabName: string) => void;
}) => {
  // return (
  //   <button
  //     onClick={() => onClick(tabName)}
  //     className={` text-[#fff] flex-1 h-full ${
  //       tabName == currActiveTab
  //         ? "border-b-4 border-[#00DBA4] font-bold bg-transparent"
  //         : "border-b-2 bg-transparent"
  //     } rounded-none`}
  //   >
  //     {tabName == "Due Invoice" ? "Payment History" : "Transaction History"}
  //   </button>
  // );

  return (
    <button
      onClick={() => onClick(tabName)}
      className={`flex-1 pb-3 text-white font-medium relative active:opacity-50 transition-opacity ${
        tabName == currActiveTab ? "opacity-100" : "opacity-70"
      }`}
    >
      {tabName}
      {tabName == currActiveTab && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#00DBA4] rounded-full"></div>
      )}
    </button>
  );
};

export default PaymentTabs;

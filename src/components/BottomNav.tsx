import { Link, useLocation } from "react-router-dom";
import { Search, User, CopyPlus, ReceiptText, Headset } from "lucide-react";
import {
  BHARAT_CONNECT,
  DASHBOARD_CONTACT,
  DASHBOARD_PLUS,
  DASHBOARD_TRANSACTION,
} from "@/constants/images";
import React from "react";

const navItems = [
  {
    label: "Dashboard",
    to: "/create-po",
    icon: DASHBOARD_PLUS,
  },
  {
    label: "Search",
    to: "/transactions",
    icon: DASHBOARD_TRANSACTION,
  },
  {
    label: "Profile",
    to: "/profile",
    icon: DASHBOARD_CONTACT,
  },
];

const BottomNav = () => {
  const location = useLocation();
  return (
    <>
      <nav
        className="fixed  bottom-0 h-[80px] pt-4 rounded-tl-[20px] rounded-tr-[20px] left-0 w-full bg-[var(--color-primary)] border-t flex justify-between z-40 shadow-md px-3 py-2"
        style={{
          marginBottom: -2,
        }}
      >
        {navItems.map((item,index) => {
          const isActive = location.pathname === item.to;
          return (
            <React.Fragment key={index}>
              <Link
                to={item.to}
                className={`flex flex-col items-center flex-1 ${
                  isActive ? "text-white font-bold" : "text-white"
                }`}
              >
                <img src={item.icon} className="mb-3 h-[46px]" />
              </Link>
            </React.Fragment>
          );
        })}
        <div className="flex absolute justify-center w-full bottom-3">
          <div
            style={{
              height: "4px",
              width: "40%",
              borderRadius: "10px",
              background: "white",
            }}
          ></div>
        </div>
      </nav>
    </>
  );
};

export default BottomNav;

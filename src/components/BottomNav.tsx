import { Link, useLocation } from "react-router-dom";
import React from "react";
import {
  ADD_ACTIVE,
  ADD_LOGO,
  HOME_ACTIVE,
  HOME_LOGO,
  INVOICE_ACTIVE,
  INVOICE_LOGO,
  SUPPORT,
  SUPPORT_ACTIVE,
  TIMEPAY,
  TIMEPAY_ACTIVE,
  
} from "@/constants/images"; // Update with your actual image imports

const navItems = [
  {
    label: "Home",
    to: "/dashboard",
    icon: HOME_LOGO,
    activeIcon:HOME_ACTIVE
  },
  {
    label: "Add",
    to: "/create-po",
    icon: ADD_LOGO,
    activeIcon:ADD_ACTIVE
  },
  {
    label: "Invoices",
    to: "/invoice",
    icon: INVOICE_LOGO,
    activeIcon:INVOICE_ACTIVE

  },
  {
    label: "Support",
    to: "/support",
    icon: SUPPORT,
    activeIcon:SUPPORT_ACTIVE

  },
  {
    label: "Timepay",
    to: "/tlogo",
    icon: TIMEPAY,
    activeIcon:TIMEPAY_ACTIVE,
    isLogo: true,
  },
];

const BottomNav = () => {
  const location = useLocation();
  return (
    <nav
      className="fixed bottom-0 pb-2 left-0 w-full h-[70px] bg-[#fff] border-t flex justify-between items-end z-40 "
    >
      {navItems.map((item, index) => {
        const isActive = location.pathname === item.to;

        return (
          <Link
            to={item.to}
            className="flex-1 flex flex-col items-center justify-end relative"
            key={index}
            style={{ zIndex: isActive ? 2 : 1 }}
          >
            {/* Active tab with curve & circle */}
            {isActive && !item.isLogo && (
              <>
                <div
                  className="absolute -top-30 left-1/2 -translate-x-1/2 flex flex-col items-center"
                  style={{ zIndex: 3 }}
                >
                  <div
                    className="bg-[#18585A] flex items-center justify-center rounded-full"
                    style={{ width: 56, height: 56 }}
                  >
                    <img src={item.activeIcon} alt={item.label} style={{ width: 32, height: 32 }} />
                  </div>
                  <span
                    className="mt-1 font-bold text-[15px] text-[#18585A]"
                    style={{ letterSpacing: ".02em" }}
                  >
                    {item.label}
                  </span>
                </div>
              </>
            )}

            {/* Inactive tabs (no curve/circle, just icon and label) */}
            {!isActive && (
              <div className="flex flex-col items-center">
                <img
                  src={item.icon}
                  alt={item.label}
                  style={{
                    width: item.isLogo ? 34 : 32,
                    height: item.isLogo ? 28 : 32,
                    opacity: item.isLogo ? 1 : 0.5,
                  }}
                />
                {item.label && (
                  <span
                    className="mt-1 text-xs text-black font-medium"
                    style={{ opacity: 0.7, letterSpacing: ".03em" }}
                  >
                    {item.label}
                  </span>
                )}
              </div>
            )}
          </Link>
        );
      })}
    </nav>
  );
};

export default BottomNav;
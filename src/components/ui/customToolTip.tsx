import React, { useMemo, useState } from "react";
import { Button, ConfigProvider, Flex, Segmented, Tooltip } from "antd";
import type { TooltipProps } from "antd";

const text = (
  <span className="text-black">
    <h2 className="font-montserrat font-bold text-[15px]">B2B ID Format</h2>
    <ul className="list-disc pl-4">
      <li className="font-montserrat text-[15px]">Prefix - Business Name</li>
      <li className="font-montserrat text-[15px]">
        Main Identifier - Unique Registered Number
      </li>
      <li className="font-montserrat text-[15px]">
        Suffix - Additional information i.e. Category, department
      </li>
      <li className="font-montserrat text-[15px]">
        <p>B2B ID Example:</p>
        <p>
          <strong>ACME-REG12345-RETAIL</strong>
        </p>
      </li>
    </ul>
  </span>
);

const buttonWidth = 18;

const CustomToolTip: React.FC = () => {
  const [arrow, setArrow] = useState<"Show" | "Hide" | "Center">("Show");

  const mergedArrow = useMemo<TooltipProps["arrow"]>(() => {
    if (arrow === "Hide") {
      return false;
    }

    if (arrow === "Show") {
      return true;
    }

    return {
      pointAtCenter: true,
    };
  }, [arrow]);

  return (
    <ConfigProvider
      button={{
        style: {
          width: buttonWidth,
          margin: 0,
          padding: 0,
          height: 18,
          border: 0,
          borderRadius: 50,
        },
      }}
    >
      {/* <Segmented
          value={arrow}
          options={["Show", "Hide", "Center"]}
          onChange={setArrow}
          style={{ marginBottom: 24 }}
        /> */}
      <Tooltip placement="left" title={text} arrow={mergedArrow} color="white">
        <Button>
          <div className="absolute text-[#2196f3] hover:text-[#1E84D6] transition-colors duration-300 w-[18px]">
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                width="18px"
                height="18px"
                viewBox="0 0 48 48"
                fill="currentColor"
              >
                {/* 2196f3 */}
                <path
                  fill="currentColor"
                  d="M44,24c0,11.045-8.955,20-20,20S4,35.045,4,24S12.955,4,24,4S44,12.955,44,24z"
                ></path>
                <path
                  fill="#fff"
                  d="M22 22h4v11h-4V22zM26.5 16.5c0 1.379-1.121 2.5-2.5 2.5s-2.5-1.121-2.5-2.5S22.621 14 24 14 26.5 15.121 26.5 16.5z"
                ></path>
              </svg>
            </div>
          </div>
        </Button>
      </Tooltip>
    </ConfigProvider>
  );
};

export default CustomToolTip;

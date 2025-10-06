import React from "react";

const DownloadFile = ({ base64Data, fileName }) => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href =`data:image/png;base64,`+ base64Data;
    link.download = fileName; // e.g., 'document.pdf'
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return <button className="bg-[#0E7077] text-white  px-1 py-1 rounded" onClick={handleDownload}>Download</button>;
};

export default DownloadFile;

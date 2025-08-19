import React from 'react';

export default function LoadingSpinner() {
  return (
    // <div className="flex items-center justify-center min-h-screen bg-gray-100">
    //   <div className="relative">
    //     <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
    //   </div>
    // </div>

    // Version 1 FIXME:
    // <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
    //   <div className="relative">
    //     <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
    //   </div>
    // </div>

    // Version 2 FIXME:
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-lg p-6 flex items-center justify-center">
        {/* Main spinner */}
        <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
      </div>
    </div>
  );
}
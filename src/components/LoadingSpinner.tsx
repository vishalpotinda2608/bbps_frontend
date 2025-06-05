import React from 'react';

export default function LoadingSpinner() {
  return (
    // <div className="flex items-center justify-center min-h-screen bg-gray-100">
    //   <div className="relative">
    //     <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
    //   </div>
    // </div>
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
      </div>
    </div>
  );
}
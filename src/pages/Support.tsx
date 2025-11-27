import React from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

export default function Support() {
  const navigate = useNavigate();
  return (
    <PageLayout isHeader={false} title="" onBack={() => navigate(-1)}>
      <DashboardHeader />
      <div className="min-h-screen mt-12 p-4 sm:p-6 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#fff] mb-2">Coming Soon 🚀</h1>
        </div>
      </div>
    </PageLayout>
  );
}
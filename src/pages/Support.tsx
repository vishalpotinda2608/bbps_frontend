import React from "react";
import { Mail, Phone, Clock, HelpCircle } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

const faqs = [
  {
    q: "How do I search and map a counterparty?",
    a: "Go to Search from the dashboard, enter GSTIN or B2B ID, then map the supplier to your account.",
  },
  {
    q: "How do I create a purchase order?",
    a: "Use Add on the bottom navigation or Create PO. Fill order details, items, review, and submit.",
  },
  {
    q: "How do I record a payment?",
    a: "Open Payments, select a due invoice, choose offline/record payment, and enter UTR details.",
  },
];

export default function Support() {
  const navigate = useNavigate();
  return (
    <PageLayout isHeader={false} title="" onBack={() => navigate(-1)} isBottom>
      <DashboardHeader />
      <div className="min-h-screen mt-14 p-4 pb-28 bg-[#f5f7f8]">
        <h1 className="text-xl font-semibold text-[#13666B] mb-1">Support</h1>
        <p className="text-sm text-gray-600 mb-6">
          Get help with Bharat Connect B2B buyer flows.
        </p>

        <div className="space-y-3 mb-8">
          <div className="bg-white rounded-xl p-4 flex items-start gap-3 shadow-sm">
            <Phone className="text-[#13666B] mt-0.5" size={20} />
            <div>
              <p className="font-medium text-gray-900">Helpline</p>
              <p className="text-sm text-gray-600">1800-123-4567 (Mock)</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 flex items-start gap-3 shadow-sm">
            <Mail className="text-[#13666B] mt-0.5" size={20} />
            <div>
              <p className="font-medium text-gray-900">Email</p>
              <p className="text-sm text-gray-600">support@mock-bbps.local</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 flex items-start gap-3 shadow-sm">
            <Clock className="text-[#13666B] mt-0.5" size={20} />
            <div>
              <p className="font-medium text-gray-900">Hours</p>
              <p className="text-sm text-gray-600">Mon–Sat, 9:00 AM – 6:00 PM IST</p>
            </div>
          </div>
        </div>

        <h2 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <HelpCircle size={18} className="text-[#13666B]" />
          FAQs
        </h2>
        <div className="space-y-3">
          {faqs.map((item) => (
            <div key={item.q} className="bg-white rounded-xl p-4 shadow-sm">
              <p className="font-medium text-gray-900 mb-1">{item.q}</p>
              <p className="text-sm text-gray-600">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}

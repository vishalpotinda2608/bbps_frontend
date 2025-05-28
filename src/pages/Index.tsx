
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";

const Index = () => {
  const navigate = useNavigate();
  const { isNewUser } = useAppSelector((state) => state.auth);
  
  useEffect(() => {
    if (isNewUser) {
      navigate("/onboarding");
    } else {
      navigate("/dashboard");
    }
  }, [isNewUser, navigate]);
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to BBPS Ecosystem</h1>
        <p className="text-xl text-gray-600">Loading your dashboard...</p>
      </div>
    </div>
  );
};

export default Index;

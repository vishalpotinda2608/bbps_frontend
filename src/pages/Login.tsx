import React, { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Smartphone, Shield, Sparkles } from "lucide-react";
import { BHARAT_CONNECT } from "@/constants/images";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/store/hooks";
import { setNewUser, setSignUp } from "@/store/slices/loginSlice";

const OTP_LENGTH = 4;

const Login: React.FC = () => {
  const [mobile, setMobile] = useState("");
  const [step, setStep] = useState<"MOBILE" | "OTP">("MOBILE");
  const [otp, setOtp] = useState("");
  const [resendIn, setResendIn] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setInterval(() => setResendIn((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [resendIn]);

  const isMobileValid = useMemo(() => /^\d{10}$/.test(mobile), [mobile]);
  const isOtpValid = useMemo(
    () => new RegExp(`^\\d{${OTP_LENGTH}}$`).test(otp),
    [otp]
  );

  const handleSendOtp = async () => {
    if (!isMobileValid) return;
    dispatch(setSignUp({ signupMobile: mobile }));
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // setStep("OTP");
    // setResendIn(30);
    setIsLoading(false);
    if (mobile == "9999999991") {
      // navigate("/dashboard");
      dispatch(setNewUser({ isNewUser: false }));
    } else if (mobile == "9999999992" || mobile == "9999999993") {
      // navigate("/");
      dispatch(setNewUser({ isNewUser: true }));
    }
  };

  const handleVerifyOtp = async () => {
    if (!isOtpValid) return;
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    // UI-only: no side effects
  };

  const handleResend = async () => {
    if (resendIn > 0) return;
    await handleSendOtp();
  };

  const handleBack = () => {
    setStep("MOBILE");
    setOtp("");
    setResendIn(0);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-auth-bg bg-gradient-to-br from-background via-background to-primary/10 px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <Card className="w-full max-w-md relative z-10 bg-auth-card/50 backdrop-blur-xl border-auth-card-border shadow-2xl animate-fade-in">
        <CardHeader className="text-center pb-8">
          <img
            src={BHARAT_CONNECT}
            alt="Bharat Connect Logo"
            className="h-8   w-auto"
            style={{ objectFit: "contain" }}
          />
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
            {step === "MOBILE" ? "Welcome Back" : "Verify Your Phone"}
          </CardTitle>
          <p className="text-muted-foreground mt-2">
            {step === "MOBILE"
              ? "Enter your mobile number to continue"
              : `Enter the ${OTP_LENGTH}-digit code sent to your phone`}
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-6 animate-slide-in">
            <div className="space-y-3">
              <Label htmlFor="mobile" className="text-sm font-medium">
                Mobile Number
              </Label>
              <div className="relative">
                <Input
                  id="mobile"
                  placeholder="Enter 10-digit mobile number"
                  inputMode="numeric"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => {
                    const v = e.target.value.replace(/[^\d]/g, "");
                    setMobile(v);
                  }}
                  className="bg-auth-input border-auth-input-border h-12 text-lg pl-4 focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300"
                />
                {mobile && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {isMobileValid ? (
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    ) : (
                      <div className="w-2 h-2 bg-muted-foreground/50 rounded-full" />
                    )}
                  </div>
                )}
              </div>
            </div>

            <Button
              className="w-full h-12 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!isMobileValid || isLoading}
              onClick={handleSendOtp}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Sending...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  Continue
                  <Sparkles className="w-4 h-4" />
                </div>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;

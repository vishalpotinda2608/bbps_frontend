
import { useState } from "react";
import PageLayout from "../components/PageLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { MOBILE_REGEX } from "@/constants/regex";
import { ValidatedInput } from "@/components/ui/validated-input";
import { Info } from "lucide-react";
import { InputWithValidation } from "@/components/ui/InputWithValidation";

const PanValidation = () => {
  const navigate = useNavigate();
  
  // State variables
  const [mobileNumber, setMobileNumber] = useState("+91-");
  const [panMapped, setPanMapped] = useState("BQRRS871E");
  const [nameOnCard, setNameOnCard] = useState("Test Merchant");
  const [selectedB2bId, setSelectedB2bId] = useState("customise");
  const [prefix, setPrefix] = useState("");
  const [mainIdentifier, setMainIdentifier] = useState("");
  const [suffix, setSuffix] = useState("");

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMobileNumber(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedB2bId === "customise" && (!prefix || !mainIdentifier || !suffix)) {
      toast({
        variant: "destructive",
        title: "Missing information",
        description: "Please fill in all B2B ID fields",
      });
      return;
    }
    
    toast({
      title: "Success",
      description: "Account created successfully",
    });
    
    // Navigate to appropriate page after successful validation
    navigate("/dashboard");
  };

  return (
    <PageLayout title="PAN Validation" onBack={() => navigate(-1)}>
      <div className="px-5 py-4">
        <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
          {/* Buyer Mobile Number */}
          <div>
            <label className="block mb-1 text-[15px] font-semibold">
              Buyer Mobile Number
            </label>
            <Input
              value={mobileNumber}
              onChange={handleMobileChange}
              className="bg-[#F3F3F3] text-[#222]"
              disabled
            />
          </div>

          {/* PAN Mapped */}
          <div>
            <label className="block mb-1 text-[15px] font-semibold">
              PAN Mapped
            </label>
            <Input
              value={panMapped}
              className="bg-[#F3F3F3] text-[#222]"
              disabled
            />
          </div>

          {/* Permanent Account Number */}
          <div>
            <label className="block mb-1 text-[15px] font-semibold">
              Permanent Account Number
            </label>
            <Input
              value={panMapped}
              className="bg-[#F3F3F3] text-[#222]"
              disabled
            />
          </div>

          {/* Name on Card */}
          <div>
            <label className="block mb-1 text-[15px] font-semibold">
              Name on Card
            </label>
            <Input
              value={nameOnCard}
              className="bg-[#F3F3F3] text-[#222]"
              disabled
            />
          </div>

          {/* Select B2B ID */}
          <div>
            <label className="block mb-2 text-[15px] font-semibold">
              Select B2B ID
            </label>
            <RadioGroup
              value={selectedB2bId}
              onValueChange={setSelectedB2bId}
              className="grid grid-cols-2 gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem id="sample1" value="sample1" />
                <Label htmlFor="sample1" className="font-normal">Sample 1</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem id="sample2" value="sample2" />
                <Label htmlFor="sample2" className="font-normal">Sample 2</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem id="sample3" value="sample3" />
                <Label htmlFor="sample3" className="font-normal">Sample 3</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem id="customise" value="customise" />
                <Label htmlFor="customise" className="font-normal">Customise</Label>
              </div>
            </RadioGroup>
          </div>

          {/* B2B ID - Custom Fields */}
          {selectedB2bId === "customise" && (
            <div>
              <label className="block mb-2 text-[15px] font-semibold">
                B2B ID
              </label>
              <div className="flex gap-2">
                <div className="flex-1">
                  <InputWithValidation
                    placeholder="Ex. abc"
                    value={prefix}
                    onChange={(e) => setPrefix(e.target.value)}
                    className="bg-[#F3F3F3] text-[#222]"
                  />
                  <p className="text-xs text-gray-500 mt-1 text-center">Prefix</p>
                </div>
                <div className="flex-1">
                  <InputWithValidation
                    placeholder="Enter"
                    value={mainIdentifier}
                    onChange={(e) => setMainIdentifier(e.target.value)}
                    className="bg-[#F3F3F3] text-[#222]"
                  />
                  <p className="text-xs text-gray-500 mt-1 text-center">Main Identifier</p>
                </div>
                <div className="flex-1 relative">
                  <InputWithValidation
                    placeholder="Ex. cde"
                    value={suffix}
                    onChange={(e) => setSuffix(e.target.value)}
                    className="bg-[#F3F3F3] text-[#222]"
                  />
                  <span className="absolute right-2 top-3 text-[#09A0DC]">
                    <Info size={16} />
                  </span>
                  <p className="text-xs text-gray-500 mt-1 text-center">Suffix</p>
                </div>
              </div>
            </div>
          )}

          {/* Create Account Button */}
          <Button 
            type="submit" 
            className="w-full py-6 mt-6 bg-[#09A0DC] hover:bg-[#0891c4]"
          >
            Create Account
          </Button>
        </form>
      </div>
    </PageLayout>
  );
};

export default PanValidation;

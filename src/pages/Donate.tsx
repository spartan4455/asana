// src/pages/donate.tsx or app/donate/page.tsx

import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Heart, Shield, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Donate = () => {
  const { toast } = useToast();
  const [amount, setAmount] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [network, setNetwork] = useState<string>("MTN");
  const [isRecurring, setIsRecurring] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const presetAmounts = [50, 100, 250, 500, 1000, 2000];

  const isValidGhanaPhone = (p: string) => {
    const digits = p.replace(/\D/g, "");
    return (
      (digits.length === 10 && digits.startsWith("0")) ||
      (digits.length === 12 && digits.startsWith("233")) ||
      digits.length === 9
    );
  };

  // ✅ This now triggers MoMo API payment via your backend
  const donateNow = async (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault?.();

    if (!amount || Number(amount) <= 0) {
      toast({ title: "Invalid amount", description: "Enter amount > 0.", variant: "destructive" });
      return;
    }

    if (!isValidGhanaPhone(phoneNumber)) {
      toast({ title: "Invalid phone", description: "Enter valid Ghana number.", variant: "destructive" });
      return;
    }

    setLoading(true);

    const res = await fetch("/api/donate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ amount, phoneNumber, network }),
              });
              

    try {
      const res = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount,
          phoneNumber,
          network,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast({
          title: "Payment initiated",
          description: "A Mobile Money prompt has been sent to your phone. Approve to complete donation.",
        });
        setAmount("");
        setPhoneNumber("");
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to initiate payment.",
          variant: "destructive",
        });
      }
    } catch (err) {
      console.error(err);
      toast({
        title: "Network Error",
        description: "Could not connect to payment server.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <section className="pt-32 pb-20 bg-gradient-to-b from-muted to-background">
        <div className="container mx-auto px-4 text-center mb-12">
          <h1 className="font-heading font-bold text-5xl md:text-6xl text-foreground mb-6">Make a Donation</h1>
          <p className="font-body text-xl text-muted-foreground max-w-3xl mx-auto">
            Your generosity transforms lives. Every donation helps us provide essentials to children in need.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card className="border-border shadow-xl">
            <CardHeader>
              <CardTitle className="font-heading text-3xl text-foreground">
                Choose Your Donation Amount
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={donateNow} className="space-y-6">
                <div className="grid grid-cols-3 gap-3">
                  {presetAmounts.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAmount(preset.toString())}
                      className={`py-3 rounded-lg border-2 font-heading font-semibold ${
                        amount === preset.toString()
                          ? "border-primary bg-primary text-white"
                          : "border-border hover:border-primary"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter custom amount (GHS)"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  disabled={loading}
                />

                <Input
                  id="phone"
                  type="tel"
                  placeholder="0XX XXX XXXX"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  disabled={loading}
                />

                <RadioGroup value={network} onValueChange={setNetwork}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="MTN" id="mtn" />
                    <Label htmlFor="mtn">MTN</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="VODAFONE" id="vodafone" />
                    <Label htmlFor="vodafone">Vodafone</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="AIRTELTIGO" id="airteltigo" />
                    <Label htmlFor="airteltigo">AirtelTigo</Label>
                  </div>
                </RadioGroup>

                <Button type="submit" className="w-full text-xl py-6" disabled={loading}>
                  {loading ? "Processing..." : "Donate Now"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Donate;

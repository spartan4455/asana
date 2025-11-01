import crypto from "crypto";

// Sandbox URLs (change to production when live)
const BASE_URL = "https://sandbox.momodeveloper.mtn.com";

// Your subscription keys (these can stay here for testing but move to .env later)
const PRIMARY_KEY = "06466676d5ca4a4ca5aad22732a57ad3";
const SECONDARY_KEY = "4070d831a1d04cd7a668341f80bbacd4";

// Replace with your MTN Developer account’s user ID and API key (not subscription key)
const USER_ID = "YOUR_COLLECTION_USER_ID";
const API_KEY = "YOUR_COLLECTION_API_KEY";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { amount, phoneNumber } = req.body;

  if (!amount || !phoneNumber) {
    return res.status(400).json({ error: "Missing amount or phone number" });
  }

  try {
    // Step 1: Generate Access Token
    const tokenResponse = await fetch(`${BASE_URL}/collection/token/`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${USER_ID}:${API_KEY}`).toString("base64")}`,
        "Ocp-Apim-Subscription-Key": PRIMARY_KEY,
      },
    });

    if (!tokenResponse.ok) {
      const errorText = await tokenResponse.text();
      console.error("Token Error:", errorText);
      return res.status(400).json({ error: "Failed to get access token" });
    }

    const { access_token } = await tokenResponse.json();

    // Step 2: Request Payment (Prompt to user)
    const referenceId = crypto.randomUUID();

    const paymentResponse = await fetch(`${BASE_URL}/collection/v1_0/requesttopay`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${access_token}`,
        "X-Reference-Id": referenceId,
        "X-Target-Environment": "sandbox",
        "Ocp-Apim-Subscription-Key": PRIMARY_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: amount.toString(),
        currency: "GHS",
        externalId: Date.now().toString(),
        payer: {
          partyIdType: "MSISDN",
          partyId: phoneNumber.replace(/\D/g, ""), // sanitize input
        },
        payerMessage: "Donation to Children Foundation",
        payeeNote: "Thank you for supporting us",
      }),
    });

    if (!paymentResponse.ok) {
      const errorText = await paymentResponse.text();
      console.error("Payment Error:", errorText);
      return res.status(400).json({ error: "Failed to initiate payment" });
    }

    return res.status(200).json({
      success: true,
      message: "Payment prompt sent successfully",
    });
  } catch (error) {
    console.error("Server Error:", error);
    return res.status(500).json({ error: "Server Error" });
  }
}

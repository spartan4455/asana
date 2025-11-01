// backend/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Environment variables (create a .env file, see below)
const HUBTEL_CLIENT_ID = process.env.HUBTEL_CLIENT_ID;
const HUBTEL_CLIENT_SECRET = process.env.HUBTEL_CLIENT_SECRET;
const HUBTEL_ACCOUNT_NUMBER = process.env.HUBTEL_ACCOUNT_NUMBER; // Hubtel POS Sales / merchant account number (digits)
const PORT = process.env.PORT || 3001;
const CALLBACK_SECRET = process.env.CALLBACK_SECRET || "change-me"; // simple shared secret for verifying callbacks (optional)

/**
 * Utility: convert local Ghana number 0XX... to international format 233...
 * Accepts numbers like 0592448667 or +233592448667 or 592448667
 */
function normalizeGhanaPhone(phone) {
  let p = (phone || "").replace(/\s|\-|\(|\)/g, "");
  if (p.startsWith("+")) p = p.slice(1);
  if (p.startsWith("0")) p = "233" + p.slice(1);
  if (!p.startsWith("233") && p.length === 9) p = "233" + p; // if user typed 592448667
  return p;
}

/**
 * POST /api/donate
 * Body: { amount, phone, network, fullname (optional) }
 * Initiates a Hubtel "Receive Mobile Money" request which should prompt customer's phone.
 */
app.post("/api/donate", async (req, res) => {
  try {
    const { amount, phone, network, fullname } = req.body;

    if (!amount || !phone) {
      return res.status(400).json({ error: "Missing amount or phone" });
    }

    // normalize phone to international (233...)
    const customerMsisdn = normalizeGhanaPhone(phone);

    // Build payload for Hubtel Receive Money endpoint.
    // Confirm exact field names with Hubtel docs — this is based on Hubtel's "Receive Money" pattern.
    const payload = {
      customerName: fullname || "Donor",
      customerMsisdn: customerMsisdn,
      amount: amount,
      // Description to show in prompt or records
      description: "Donation to Asana's Foundation - Put smile on their face",
      clientReference: `ASANA-${Date.now()}`,
      merchantAccountNumber: HUBTEL_ACCOUNT_NUMBER,
      // optional: you can pass network if Hubtel supports it explicitly
      network: network // e.g. 'MTN', 'VODAFONE', 'AIRTELTIGO'
    };

    // Basic Auth header
    const auth = Buffer.from(`${HUBTEL_CLIENT_ID}:${HUBTEL_CLIENT_SECRET}`).toString("base64");

    // NOTE: Hubtel's "Receive Mobile Money" / direct charge endpoint base (replace with exact one from your Hubtel docs)
    // Example pattern from Hubtel docs: https://rmp.hubtel.com/merchantaccount/merchants/ACCOUNTNUMBER/receive/mobilemoney
    const endpoint = `https://rmp.hubtel.com/merchantaccount/merchants/${HUBTEL_ACCOUNT_NUMBER}/receive/mobilemoney`;

    const resp = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Authorization": `Basic ${auth}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload),
      // add appropriate timeouts in production
    });

    const data = await resp.json();

    // Hubtel will typically return a correlation id or status to indicate the prompt has been sent.
    // Save clientReference and any returned transaction ID in your DB to track status.
    if (resp.ok) {
      return res.json({
        ok: true,
        message: "Payment prompt sent. Please approve it on your phone.",
        clientReference: payload.clientReference,
        hubtelResponse: data
      });
    } else {
      console.error("Hubtel error", data);
      return res.status(500).json({ error: "Hubtel request failed", details: data });
    }
  } catch (err) {
    console.error("Server error", err);
    return res.status(500).json({ error: "Server error" });
  }
});

/**
 * POST /api/hubtel-callback
 * Hubtel will call your callback URL when payment is completed/failed.
 * Configure this URL in your Hubtel merchant settings.
 * (Verify callback authenticity using headers or a shared secret if available.)
 */
app.post("/api/hubtel-callback", (req, res) => {
  try {
    // Optional basic verification: check a header or body secret field
    const incomingSecret = req.headers["x-hubtel-secret"] || req.body.secret;
    if (CALLBACK_SECRET && incomingSecret && incomingSecret !== CALLBACK_SECRET) {
      // not verified
      console.warn("Callback verification failed");
      return res.status(401).send("Unauthorized");
    }

    // Example callback payload handling:
    const callbackData = req.body;
    console.log("Hubtel callback received:", JSON.stringify(callbackData));

    // TODO: Persist callbackData to database and update donation record by clientReference
    // e.g., mark donation record as 'completed' or 'failed' and send donor SMS/email receipt.

    // Respond quickly to Hubtel
    res.status(200).json({ received: true });
  } catch (err) {
    console.error("Callback handler error", err);
    res.status(500).send("Error");
  }
});

app.listen(PORT, () => {
  console.log(`Hubtel donate server running on port ${PORT}`);
  console.log("Ensure your webhook/callback URL is reachable publicly and set in Hubtel dashboard.");
});

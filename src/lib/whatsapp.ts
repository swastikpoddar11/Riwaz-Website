import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_WHATSAPP_NUMBER || "whatsapp:+14155238886";

let client: twilio.Twilio | null = null;
if (accountSid && accountSid.startsWith("AC") && authToken) {
  client = twilio(accountSid, authToken);
}

export async function sendWhatsAppMessage(toPhone: string, message: string) {
  if (!client) {
    console.log("Mock WhatsApp message (Twilio not configured) TO ->", toPhone);
    console.log("MESSAGE:", message);
    return;
  }
  
  // Ensure the recipient number is formatted correctly for WhatsApp
  // Assuming the number has a country code like +919876543210
  const formattedPhone = toPhone.startsWith('whatsapp:') ? toPhone : `whatsapp:${toPhone.startsWith('+') ? '' : '+'}${toPhone}`;
  
  try {
    await client.messages.create({
      body: message,
      from: fromNumber,
      to: formattedPhone
    });
    console.log(`Successfully sent WhatsApp to ${formattedPhone}`);
  } catch (error) {
    console.error("Twilio Verification Error:", error);
  }
}

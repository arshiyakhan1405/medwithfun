'use server'

import { sendDownloadEmail } from "../lib/resend";

export async function triggerEmailAction(email: string) {
  // Basic Email Validation: Check agar email format sahi hai ya nahi
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!email || !emailRegex.test(email)) {
    return { success: false, error: "Please enter a valid email address" };
  }

  try {
    // Ebook ka link
    const downloadLink = "https://drive.google.com/file/d/1R6kRxP80LaHBWJX3jP_Nm6svQzTlq6Ok/view?usp=sharing";
    
    // Email bhejne ka function call
    await sendDownloadEmail(email, downloadLink);
    
    return { success: true };
  } catch (error) {
    console.error("Action error:", error);
    return { success: false, error: "Failed to send email" };
  }
}
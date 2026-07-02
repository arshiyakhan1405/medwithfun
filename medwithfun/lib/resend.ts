import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendDownloadEmail = async (userEmail: string, downloadLink: string) => {
  // Error handling ko yahan se hatao ya 'throw error' karo
  const { data, error } = await resend.emails.send({
    from: 'Med With Fun <onboarding@resend.dev>', // Apna brand name yahan use karo
    to: userEmail,
    subject: 'Your FMGE Success Blueprint 📚',
    html: `
      <div style="font-family: sans-serif; line-height: 1.6;">
        <h1>Thank you for your purchase!</h1>
        <p>You can access your E-book by clicking the link below:</p>
        <a href="${downloadLink}" style="background-color: #22c55e; color: black; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Download E-Book</a>
        <p>If you have any issues, reply to this email.</p>
      </div>
    `
  });

  if (error) {
    console.error("Resend Error:", error);
    throw error; // Ye error 'actions.ts' ko bhej dega
  }

  return data;
};
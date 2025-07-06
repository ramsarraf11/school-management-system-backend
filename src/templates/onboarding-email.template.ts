export const generateOnboardingEmail = (orgName: string, username: string, password: string): string => {
    return `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>Welcome to ${orgName}!</h2>
        <p>Dear Admin,</p>
        <p>We are excited to have you onboard. Below are your login credentials:</p>
        <ul>
          <li><strong>Username:</strong> ${username}</li>
          <li><strong>Password:</strong> ${password}</li>
        </ul>
        <p>Please use the credentials above to log in to your account and start managing your organization.</p>
        <p>If you have any questions, feel free to reach out to our support team.</p>
        <p>Best regards,</p>
        <p><strong>School Management System Team</strong></p>
      </div>
    `;
  };
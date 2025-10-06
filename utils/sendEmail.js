// utils/sendEmail.js

const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const sendApplicationEmail = async (applicationData) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.ADMIN_EMAIL,
            subject: 'New Job Application Received!',
            html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 20px auto; border: 1px solid #ddd; border-radius: 10px; overflow: hidden;">
                <div style="background-color: #f4f4f4; padding: 20px; text-align: center;">
                    <h1 style="color: #0056b3;">New Job Application</h1>
                </div>
                <div style="padding: 20px;">
                    <p>A new application has been submitted with the following details:</p>
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr style="background-color: #f9f9f9;">
                            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Field</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">Details</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Mobile</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${applicationData.mobile}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Skills</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${applicationData.skills}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Total Experience</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${applicationData.totalExperience} years</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Gender</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${applicationData.gender}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Date of Birth</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${new Date(applicationData.dateOfBirth).toLocaleDateString()}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Current CTC</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${applicationData.currentCTC || 'N/A'} LPA</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">PAN Number</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${applicationData.panNumber}</td>
                        </tr>
                         <tr>
                            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Preferred Interview City</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${applicationData.preferredInterviewCity}</td>
                        </tr>
                    </table>
                    <p style="margin-top: 20px;">The applicant's photo and resume have been saved to the server.</p>
                </div>
                <div style="background-color: #f4f4f4; padding: 10px; text-align: center; font-size: 12px; color: #777;">
                    <p>This is an automated notification from your application backend.</p>
                </div>
            </div>
            `,
        };
        await transporter.sendMail(mailOptions);
        console.log('Confirmation email sent successfully.');
    } catch (error) {
        console.error('Error sending email:', error);
    }
};

module.exports = { sendApplicationEmail };
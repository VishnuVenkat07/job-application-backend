// controllers/applicationController.js

const Application = require('../models/applicationModel');
const { sendApplicationEmail } = require('../utils/sendEmail');

const submitApplication = async (req, res) => {
    console.log('EMAIL_USER from .env:', process.env.EMAIL_USER);
    console.log('EMAIL_PASS from .env:', process.env.EMAIL_PASS);
    try {
        if (!req.files || !req.files.photo || !req.files.resume) {
            return res.status(400).json({ message: 'Photo and resume are required.' });
        }

        const photoPath = req.files.photo[0].path;
        const resumePath = req.files.resume[0].path;

        const newApplication = new Application({
            ...req.body,
            photoPath: photoPath,
            resumePath: resumePath,
        });

        const savedApplication = await newApplication.save();

        await sendApplicationEmail(savedApplication);

        res.status(201).json({ message: 'Application submitted successfully!' });

    } catch (error) {
        console.error('Error submitting application:', error);
        res.status(500).json({ message: 'Error submitting application. Please try again.' });
    }
};

module.exports = { submitApplication };
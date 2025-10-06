// models/applicationModel.js

const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    photoPath: {
        type: String,
        required: [true, 'A photo is required']
    },
    dateOfBirth: {
        type: Date,
        required: [true, 'Date of Birth is required']
    },
    preferredInterviewCity: {
        type: String,
        required: [true, 'Preferred interview city is required']
    },
    preferredWorkLocation: {
        type: String,
        required: [true, 'Preferred work location is required']
    },
    currentEmployer: {
        type: String,
    },
    totalExperience: {
        type: Number,
        required: [true, 'Total experience is required']
    },
    noticePeriod: {
        type: Number,
        required: [true, 'Notice period is required']
    },
    currentCTC: {
        type: Number,
    },
    diplomaPercentage: {
        type: Number,
    },
    graduationPercentage: {
        type: Number,
    },
    postGraduationPercentage: {
        type: Number,
    },
    mobile: {
        type: String,
        required: [true, 'Mobile number is required']
    },
    panNumber: {
        type: String,
        required: [true, 'PAN number is required']
    },
    resumePath: {
        type: String,
        required: [true, 'A resume is required']
    },
    skills: {
        type: String,
        required: [true, 'Skills are required']
    },
    gender: {
        type: String,
        required: [true, 'Gender is required'],
        enum: ['Male', 'Female', 'Other']
    },
    isExLACandidate: {
        type: Boolean,
        default: false
    },
}, {
    timestamps: true
});

const Application = mongoose.model('Application', applicationSchema);

module.exports = Application;
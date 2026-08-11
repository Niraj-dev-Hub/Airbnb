const cloudinary = require('cloudinary').v2;
const CloudinaryStorage = require('multer-storage-cloudinary');
const express = require('express');
const multer = require('multer');

// mapping cloudinary config
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME || process.env.CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY || process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET || process.env.CLOUD_API_SECRET,
});

const storage = CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'wanderlust_DEV',
    allowedFormats: ['png','jpg','jpeg'],
  },
});


module.exports = {
    cloudinary,
    storage,
};
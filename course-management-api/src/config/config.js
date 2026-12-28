const dotenv = require("dotenv");

const config = {
    port: Number(process.env.PORT) || '6000',
    appName: process.env.APP_NAME || 'Course Management API',
    nodeEnv: process.env.NODE_ENV || 'development',
    version: process.env.APP_VERSION || '2.0.0',
    maxCourses: Number(process.env.MAX_COURSES) || '50'
};
if (config.nodeEnv === 'development') {
    console.log(`Maksimum kurs sayi ${config.maxCourses}`);
}

module.exports = config; 
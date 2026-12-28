const config = require("../config/config");

const getCourseSettings = () => {
    return {
        appName: config.appName,
        nodeEnv: config.nodeEnv,
        port: config.port,
        version: config.version,
        maxCourses: config.maxCourses
    }
}
module.exports = {
    getCourseSettings
};
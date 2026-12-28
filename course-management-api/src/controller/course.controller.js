const service = require("../services/course.service");

const getSettings = (req, res) => {
    const settings = service.getCourseSettings()
    return res.status(200).json(settings)
}

module.exports = {
    getSettings
};


const rejectResponse = (res, resMessage, resStatus, statusCode, resData) => {
    return res.status(statusCode).json({message: resMessage, status: resStatus, data: resData});
};

module.exports = rejectResponse;
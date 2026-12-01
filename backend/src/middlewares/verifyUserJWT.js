import {verifyToken} from "../utils/createAndVerifyToken.js";
import userServices from "../services/userService.js";

const SUCCESS_STATUS = Number(process.env.SUCCESS_STATUS);
const BAD_REQUEST_STATUS = Number(process.env.BAD_REQUEST_STATUS);
const SERVER_ERROR_STATUS = Number(process.env.SERVER_ERROR_STATUS);

const TOKEN_NAME='token';

const verifyUserJWT = async(req, res, next) => {
    try{
        const token=req.cookies[TOKEN_NAME];
        const decoded=verifyToken(token);
        if(!decoded){
            return res.status(BAD_REQUEST_STATUS).send({
                status: "error",
                message: "Unauthorized",
            });
        }
        const user = await userServices.getUserByID(decoded.obj._id);
        if (!user || user.status === 'ban') return res.status(401).json({ message: 'Unauthorized' });
        await userServices.updateLastTimeLogin(user);
        req.user = user;
        next();
    }
    catch(e){
        return res.status(SERVER_ERROR_STATUS).send({
            status: "error",
            message: "Unauthorized",
        });
    }
};

export default verifyUserJWT;
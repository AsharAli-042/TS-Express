import type { Request, Response, NextFunction } from "express"

const validateNumericId= (req:Request<{id:String}>, res:Response<{message: string}>, next:NextFunction) => {
    const {id} = req.params;
    if(isNaN(Number(id))) {
        res.status(400).json({ message: "Invalid Pet ID format. ID must be a number." });
        return;
    }
    else{
        next();
    }
}

const pleaseAuth = (req:Request<{}, unknown, {}, {password:string}>, res:Response<{message: string}>, next:NextFunction) => {
    const {password} = req.query;
    if(password === "please"){
        next();
    }
    else{
        res.status(401).json({message: "Unauthorized. Please provide the correct password."});
    }
}

export {validateNumericId, pleaseAuth}
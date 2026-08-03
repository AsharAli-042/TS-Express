import express from "express";
import type { Express, Request, RequestParamHandler, Response } from "express";
import cors from "cors";

import {petRouter} from "./routes/pets.routes";

const app:Express = express();
const PORT = 8000

app.use(cors());

app.use('/pets', petRouter);

app.use((req:Request, res:Response<{message:string}>):void => {
    res.status(404).json({ message: "Route not found" });
})

app.listen(PORT, ():void => {
    console.log(`Server is running on http://localhost:${PORT}`);
})


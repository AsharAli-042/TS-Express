import express from "express";
import type { Express, Request, Response } from "express";
import cors from "cors";

import { pets } from "./data/pets";

const app:Express = express();
const PORT = 8000

app.use(cors());

type request = Request;
type response = Response;

app.get(
    "/",
    (req:request, res:response):void => {
        res.status(200).json(pets);
    }
)

app.listen(PORT, ():void => {
    console.log(`Server is running on http://localhost:${PORT}`);
})


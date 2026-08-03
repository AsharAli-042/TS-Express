import express from "express";
import type { Express, Request, RequestParamHandler, Response } from "express";
import cors from "cors";

import { pets, Pet } from "./data/pets";

const app:Express = express();
const PORT = 8000

app.use(cors());

app.get(
    "/",
    (req:Request, res:Response<Pet[]>):void => {
        res.status(200).json(pets);
    }
)

app.get(
    "/:id",
    (req:Request<{id:String}>, res:Response<Pet|{message:string}>):void => {
        const {id} = req.params;
        const pet:Pet | undefined = pets.find((pet:Pet):boolean => pet.id.toString() === id);
        if(typeof pet === "undefined") {
            res.status(404).json({ message: "Pet not found" });
            return;
        }
        res.status(200).json(pet);
    }
)

app.use((req:Request, res:Response<{message:string}>):void => {
    res.status(404).json({ message: "Route not found" });
})

app.listen(PORT, ():void => {
    console.log(`Server is running on http://localhost:${PORT}`);
})


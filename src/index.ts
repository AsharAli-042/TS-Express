import express from "express";
import type { Express } from "express";

const app:Express = express();
const PORT = 8000

app.get(
    "/",
    (req, res):void => {
        res.status(200).json({"msg": "Hello World"});
    }
)

app.listen(PORT, ():void => {
    console.log(`Server is running on http://localhost:${PORT}`);
})


import express from "express";
import type {Router} from "express";
import { getPets, getPetsById } from "../controllers/pets.controllers";
import { pleaseAuth, validateNumericId } from "../middleware/pets.middleware";

export const petRouter:Router = express.Router();

petRouter.get("/", getPets);

petRouter.get(
    "/:id",
    validateNumericId,
    pleaseAuth,
    getPetsById,
)

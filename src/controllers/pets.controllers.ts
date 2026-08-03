import type { Request, Response } from "express";
import { Pet, pets } from "../data/pets";

 type PetQueryParams = {
    species?:string,
    adopted?: 'true' | 'false',
    minAge?: string,
    maxAge?: string
}

const getPets = (req:Request<{}, unknown, {}, PetQueryParams>, res:Response<Pet[]|{message:string}>) => {
    const {species, adopted, minAge, maxAge} = req.query;
    let filteredPets:Pet[] = pets;
    if(species){
        filteredPets = filteredPets.filter((pet:Pet):boolean => pet.species.toLowerCase() === (species as string).toLowerCase());
    }
    if(adopted){
        filteredPets = filteredPets.filter((pet:Pet):boolean => pet.adopted === JSON.parse(adopted));
    }
    if(minAge){
        filteredPets = filteredPets.filter((pet:Pet):boolean => pet.age >= parseInt(minAge));
    }
    if(maxAge){
        filteredPets = filteredPets.filter((pet:Pet):boolean => pet.age <= parseInt(maxAge));
    }

    res.status(200).json(filteredPets);
  }

const getPetsById = (req:Request<{id:String}>, res:Response<Pet|{message:string}>):void => {
    const {id} = req.params;
    const pet:Pet | undefined = pets.find((pet:Pet):boolean => pet.id.toString() === id);
    if(typeof pet === "undefined") {
        res.status(404).json({ message: "Pet not found" });
        return;
    }
    res.status(200).json(pet);
}

export {getPets, getPetsById};
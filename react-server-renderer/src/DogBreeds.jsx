import React from "react";
import { createResource } from "./createResource.js";

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

const getDogBreeds = async () => {
  await delay(2000);
  const response = await fetch('https://dog.ceo/api/breeds/list/all');
  const data = await response.json();
  return data.message;
};

export function createDogBreedsResource() {
  return createResource(getDogBreeds());
}

function DogBreeds({ resource }) {
  const breeds = Object.keys(resource.read());

  return (
    <ul>
      {breeds.splice(0, 4).map((breed) => (
        <li key={breed}>{breed}</li>
      ))}
    </ul>
  );
}

export default DogBreeds;

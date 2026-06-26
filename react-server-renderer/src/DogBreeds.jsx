import React, { Suspense } from "react";
import { createResource } from "./createResource.js"

const getDogBreeds = async () => {
  const response = await fetch('https://dog.ceo/api/breeds/list/all');
  const data = await response.json();
  return data.message;
};

const dogResources = createResource(getDogBreeds());

function DogBreeds() {

  return <ul>
    <Suspense fallback={<div>견종 불러오는 중...</div>}>
      <div>{Object.keys(dogResources.read()).slice(0, 4).map((breed) =>
        <div key={breed}>{breed}</div>
      )}</div>
    </Suspense>
  </ul>
}

export default DogBreeds;
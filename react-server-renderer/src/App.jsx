import React, { Suspense } from 'react';
import DogBreeds from './DogBreeds';

function App() {
  return (
    <div>
      <h2>견종 리스트</h2>
      <Suspense fallback={<div>견종 불러오는 중...</div>}>
        <DogBreeds />
      </Suspense>
    </div>
  );
}

export default App;

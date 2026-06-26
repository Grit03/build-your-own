const express = require('express');
const path = require('path');
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const App = require('./src/App').default;
const { createDogBreedsResource } = require('./src/DogBreeds');

const app = express();

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  const dogBreedsResource = createDogBreedsResource();
  const { pipe } = ReactDOMServer.renderToPipeableStream(
    React.createElement(App, { dogBreedsResource }),
    {
    onShellReady() {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      pipe(res);
    },
    }
  );
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

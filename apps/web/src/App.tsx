import { APP_NAME, vesper } from '@basement/shared';

function App() {
  return (
    <div>
      <h1>{APP_NAME}</h1>
      <h2>{vesper.name}</h2>
      <p>
        {vesper.algorithm.bpmRange.min} - {vesper.algorithm.bpmRange.max}
      </p>
      <p>{vesper.genreId}</p>
      <p>{vesper.algorithm.soundSignature}</p>
    </div>
  );
}

export default App;

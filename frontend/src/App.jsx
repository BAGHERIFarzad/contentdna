import { useState } from 'react';
import UploadPage from './pages/UploadPage.jsx';
import ResultPage from './pages/ResultPage.jsx';

export default function App() {
  const [dna, setDna] = useState(null);
  const [file, setFile] = useState(null);

  function handleResult(dnaData, uploadedFile) {
    setDna(dnaData);
    setFile(uploadedFile);
  }

  function handleReset() {
    setDna(null);
    setFile(null);
  }

  return dna
    ? <ResultPage dna={dna} file={file} onReset={handleReset} />
    : <UploadPage onResult={handleResult} />;
}

import React, { useRef, useState } from 'react'
import './App.css'
import { Button, Container, Form } from 'react-bootstrap';

export default function App() {
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState('No file selected');

  const handleButtonClick = () => {
    fileInputRef.current.click();
  }
  const [file, setFile] = useState(null);
  const [signedUrl, setSignedUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  console.log({ file });


  const handleUpload = (e) => {
    setFile(e.target.files[0]);
    setSignedUrl(null);
  };


  const sendForSigning = async () => {
    if (!file) return;
    setLoading(true);


    const formData = new FormData();
    formData.append("pdf", file);

    const res = await fetch("/api/sign-pdf", {
      method: "POST",
      body: formData,
    });
    const blob = await res.blob();
    setSignedUrl(URL.createObjectURL(blob));
    setLoading(false);
  };


  return (
    <Container fluid>
      <div className='mb-2 mt-2'>
        <Form.Control
          className='d-none'
          type="file"
          ref={fileInputRef}
          accept="application/pdf"
          onChange={handleUpload}
          aria-label="File input for upload"
        />
        <Button variant="primary" onClick={handleButtonClick}>
          Upload File
        </Button>
        <div className='ml-2'>
          {file?.name}</div>
      </div>
      <div>
        <Button
          variant='success'
          onClick={sendForSigning}
          disabled={!file || loading}
        >
          {loading ? "Signing..." : "Send for Signing"}
        </Button>
      </div>
      {signedUrl && (
        <div className="mt-6">
          <div>Signed PDF</div>
          <iframe
            src={signedUrl}
            title="Signed PDF"
            className='pdf-viewer'
          />
        </div>
      )}
    </Container>
  );
}

import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { toast } from 'react-toastify';
import { addVideoAPI } from './services/allAPI';


function Add({setupload}) {
  const [videoDetails, setVideoDetails] = useState({ caption: "", imageUrl: "", youtubeUrl: "" })
  console.log(videoDetails);
  const [isInvalidUrl, setIsInvalidUrl] = useState(false)

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const getEmbededUrl = (url) => {
    if (url.includes("v=")) {
      const videoId = url.split("v=")[1].slice(0, 11)
      setVideoDetails({ ...videoDetails, youtubeUrl: `http://www.youtube.com/embed/${videoId}` })
      setIsInvalidUrl(false)
    } else {
      setVideoDetails({ ...videoDetails, youtubeUrl: "" })
      setIsInvalidUrl(true)
    }
  }
  const handleUpload = async () => {
    const { caption, imageUrl, youtubeUrl } = videoDetails
    if (caption && imageUrl && youtubeUrl) {
      try {
        const result = await addVideoAPI(videoDetails)
        console.log(result);
        if(result.status>=200 && result.status<300){
          setupload(result)
          toast.success(`${result.data.caption}added to yoyr collection`)
          handleClose()
          setVideoDetails({ caption: "", imageUrl: "", youtubeUrl: "" })
        }

      } catch (err) {
        console.log(err);

      }
    } else {
      toast.warning("Enter the field completely")
    }
  }
  return (
    <>
      <h3 className='text-primary'>Upload New Video <button onClick={handleShow} className='btn btn-danger rounded-circle fw-bold'>+</button></h3>

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title className='text-danger fw-bold'>Video Details!!!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Please Fill The Following Fields</p>
          <div className='border border-primary boder-3 p-3'>
            <FloatingLabel controlId="floatingInput" label="video caption" className="mb-3">
              <Form.Control onChange={(e) => setVideoDetails({ ...videoDetails, caption: e.target.value })} type="text" placeholder="video caption" />
            </FloatingLabel>
            <FloatingLabel controlId="floatingInput" label="image url" className="mb-3">
              <Form.Control onChange={(e) => setVideoDetails({ ...videoDetails, imageUrl: e.target.value })} type="text" placeholder="image url" />
            </FloatingLabel>
            <FloatingLabel controlId="floatingInput" label="youtube url" className="mb-3">
              <Form.Control onChange={(e) => getEmbededUrl(e.target.value)} type="text" placeholder="youtube url" />
            </FloatingLabel>
            {
              isInvalidUrl && <div className='text-danger fw-bold mt-2'>Invalid Youtube Url</div>
            }
          </div>

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleUpload} variant="primary">Upload</Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Add
import React, { useState } from 'react'
import { Button, Card, Modal } from 'react-bootstrap'
import { deleteVideoAPI, saveHistoryAPI } from './components/services/allAPI';


function Videocard({displayData,setdeleteVideo,insideCategory}) {

  console.log(displayData);
  

  const [show, setShow] = useState(false);

  const handleClose = ()  => setShow(false);
  const handleShow = async () =>{
    const {caption,youtubeUrl}=displayData
    const localTime=new Date()
    const dateTime=localTime.toLocaleString()
    const history={caption,youtubeUrl,dateTime}

    try{
const result=await saveHistoryAPI(history)
    }
catch(err){
  console.log(err);
  

}
    
setShow(true);
  } 

   const deleteVideo= async()=>{
    try{
     const result=await deleteVideoAPI(displayData?.id)
     console.log(result);
      if(result.status>=200 && result.status<300){
        setdeleteVideo({result})
      }
    }catch(err){
  console.log(err);
  
    }
  }

  const videoDragStarted=(e,videoDetails)=>{

    console.log(`video ${videoDetails.id}`);

    e.dataTransfer.setData("videoDetails",JSON.stringify(videoDetails))
    

  }

  return (
    <>
      <Card draggable={true} onDragStart={(e)=>videoDragStarted(e,displayData)}>
        <Card.Img onClick={handleShow} style={{height:'240px'}} variant="top" className='img-thumbnail' src={displayData.imageUrl}/>
        <Card.Body>
          <Card.Title className='d-flex align-items-center'>{displayData.caption}

{ 
 !insideCategory &&
        <button onClick={deleteVideo}  className='btn'><i className="fa-solid fa-trash text-danger"></i></button> 
}     
   </Card.Title>
        </Card.Body>
      </Card>


      <Modal size='lg' show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{displayData.caption}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <iframe className='w-100' width="560" height="315" src={`${displayData.youtubeUrl}?autoplay=1`} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </Modal.Body>
      </Modal>


    </>
  )
}

export default Videocard
import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import Videocard from '../Videocard'
import { addVideoAPI, getVideoAPI, updateCategoryAPI } from './services/allAPI'





function View({upload,deleteVideoResponseCat,setupdateCatResponse}) {



  const [allVideos,setAllVideos]=useState([])

  const [deleteVideo,setdeleteVideo]=useState({})

 useEffect(()=>{
  getAllVideos()

 },[upload,deleteVideo,deleteVideoResponseCat])
  const getAllVideos=async()=>{
    try{
      const result=await getVideoAPI()
      console.log(result);
      setAllVideos(result.data)
      

    }catch(err){
       console.log(err);
       
    }
  }
  const videoDropped=async(e)=>{
    console.log(`video dropped`);
    const data=JSON.parse(e.dataTransfer.getData("data"))
    console.log(data);

    const {categoryDetails,videoDetails}=data

try{
  const result=await addVideoAPI(videoDetails)
  if(result.status>=200&& result.status<300){
    getAllVideos()
    categoryDetails.videos=categoryDetails.videos.filter(video=>video.id!=videoDetails.id)
    const result=await updateCategoryAPI(categoryDetails.id,categoryDetails)
    if(result.status>=200 && result.status<300){
      setupdateCatResponse(result)
    }
  }

}
    catch(err){
      console.log(err);
      
    }
  }
    


    
  
  return (
    <>
      <Row onDrop={(e) => videoDropped(e)} onDragOver={(e) => e.preventDefault()}>
        {
          allVideos.length>0 ?
          allVideos.map(video=>(
            <Col lg={4} md={6} sm={12}><br />
          <Videocard displayData={video} setdeleteVideo={setdeleteVideo} />
        </Col>
          ))
          
        :
        <div className='fw-bold text-danger mt-3'>No Videos Added Yet</div>
        }
      </Row>
    </>
  )
}

export default View
import React, { useState } from 'react'
import Add from './components/Add'
import { Link } from 'react-router-dom'
import View from './components/View'
import Category from './components/Category'

function Home() {
  const [upload,setupload]=useState({})
    const [deleteVideoResponseCat,setDeleteVideoResponse]=useState({})
    const [updateCatResponse,setupdateCatResponse]=useState({})
    



  return (
    <>
      <div className='container  my-5 d-flex align-items-center justify-content-between'>
        <Add setupload={setupload} />
        <Link to={'/history'} className='text-decoration-none fw-bold text-danger'>Watch History</Link>
      </div>
      <div className='row mx-5'>
        <div className="col-lg-6">
          <h3 className='text-danger'>All Videos</h3>
          <View upload={upload} deleteVideoResponseCat={deleteVideoResponseCat} setupdateCatResponse={setupdateCatResponse}  />
        </div>
        <div className="col-lg-6">
          <Category setDeleteVideoResponse={setDeleteVideoResponse} updateCatResponse={updateCatResponse} />
        </div>
      </div>
    </>
  )
}

export default Home
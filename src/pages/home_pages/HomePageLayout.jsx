import React from 'react'
import { Outlet } from 'react-router-dom'
import CustomHeader from '../../custom_components/custom_header/CustomHeader'

function HomePageLayout() {
  return (
    <div>
     <CustomHeader/>
      <Outlet/>
      </div>
  )
}

export default HomePageLayout
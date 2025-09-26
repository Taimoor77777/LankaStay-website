import React from 'react'
import NavigationBar from '../components/NavigationBar'
import Footer from '../components/Footer'
import DetailsHeader from '../components/DetailsHeader'
import DetailsOne from '../components/DetailsOne'
import DetailsTwo from '@/components/DetailsTwo'
import DetailsThree from '@/components/DetailsThree'

export default function DetailsPage() {
  return (
    <>
    <NavigationBar />
    <DetailsHeader/>
    <DetailsOne/>
    <DetailsTwo/>
    <DetailsThree/>
    <Footer/>
    </>
  )
}

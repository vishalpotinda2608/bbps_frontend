import PageLayout from '@/components/PageLayout'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const Payment = () => {
    const navigate=useNavigate()
  return (
    <PageLayout title='Payment' isBottom={false} onBack={()=>navigate(-1)}>
      <h1>Payment</h1>
    </PageLayout>
  )
}

export default Payment

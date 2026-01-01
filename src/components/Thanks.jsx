import React from 'react'

const Thanks = () => {
  const thanksText = "Thanks for confirming your subscription! We hope you have fun using our platform. If you ever need support, please feel free to email us at support@loremgaming.com."
  return (
    <div className='flex flex-col justify-center items-center h-full'> 
      <img src={`${process.env.PUBLIC_URL}/assets/icon-thank-you.svg`} alt='thank-you-img'/>
      <h2 className='text-3xl my-2'>Thank you!</h2>
      <p className='text-center'>{thanksText}</p>
    </div>
  )
}

export default Thanks

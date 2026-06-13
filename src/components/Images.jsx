import React from 'react'

const Images = (props) => {

  return (
    <div className='flex flex-wrap gap-8'>
      {props.data.map((image, idx) => (
        <div key={idx} >
          <a href={image.url}>
            <img src={image.download_url} className='h-40 w-40 object-cover rounded-2xl' />
            <h3 className='text-center'>{image.author}</h3>
          </a>
        </div>
      ))}
    </div>
  )
}

export default Images
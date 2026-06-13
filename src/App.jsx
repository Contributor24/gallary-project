import React from 'react'
import Images from './components/Images'

const App = () => {
  const [data, setData] = React.useState([])
  const [index, setIndex] = React.useState(1)

  const getData = async () => {
    try {
      const response = await fetch(`https://picsum.photos/v2/list?page=${index}&limit=24`)
      const data = await response.json()
      setData(data)
      console.log(data)
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  React.useEffect(() => {
    getData()
  }, [index])

  return (
    <div className='p-4'>
      <Images data={data} />
      <div className='flex items-center justify-center mt-8'>
        <button
          className='px-4 py-2 bg-amber-400 rounded-2xl mr-4'
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1)
            }
          }}
        >prev</button>
        <h3>Page {index}</h3>
        <button
          className='px-4 py-2 bg-amber-400 rounded-2xl ml-4'
          onClick={() => {
            setIndex(index + 1)
          }}
        >next</button>
      </div>
    </div>
  )
}

export default App
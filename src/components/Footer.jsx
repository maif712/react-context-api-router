


import React, { useContext } from 'react'
import AppContext from '../AppContext'

const Footer = () => {

    const {handleInc} = useContext(AppContext)

  return (
    <footer className='bg-gray-900 text-white py-4 text-center mt-auto'>
        <button onClick={handleInc}>Click to inc</button>
        <p>This is footer content. Made with love by <span className='bg-blue-700 px-3 py-1 rounded-md uppercase font-semibold'>testname</span></p>
    </footer>
  )
}

export default Footer
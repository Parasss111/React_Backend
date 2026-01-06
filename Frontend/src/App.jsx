import React, { useEffect } from 'react'
import axios from 'axios'
import Form from './Components/userForm/Form'
import Data from './Components/userForm/Data'
const App = () => {

  // useEffect(() => {
  //   async function data() {

  //     const data = await axios.post("http://localhost:3000/user/login", { username: "Hii", XYZ: "ALJAKJ" })

  //     console.log(data.data)
  //     // SVGMetadataElement()
  //   }
  //   data()
  // }, [])
  return (
    <div>
      <Form />
      <Data />
    </div>
  )
}

export default App

import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='parent'>
     
      <Card user="Next JS" time ={5} img= "https://images.unsplash.com/photo-1767891635138-03833168bd89?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNXx8fGVufDB8fHx8fA%3D%3D" />
      <Card user="Node JS" time ={21} img ="https://images.unsplash.com/photo-1767041573027-f77c33df6b7c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1OXx8fGVufDB8fHx8fA%3D%3D"/>
      <Card user="Express JS" time ={14} img="https://images.unsplash.com/photo-1761839258623-e232e15f7ff3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxODR8fHxlbnwwfHx8fHw%3D"/>


    
    </div>
  )
}

export default App



import './App.css'
import { useState} from 'react'

function App() {

  const [ismm, setIsm] = useState([
    {ism: 'Ali', familya: 'Valiyev', yosh: 20},
    {ism: 'Charos', familya: 'Umirboyeva', yosh: 17},
  ]) 
   
  const [inpVal, setInpVal] = useState('A')
  const [inpVal2, setInpVal2] = useState('V')
  const [inpVal3, setInpVal3] = useState(20)
  const [text, setText] = useState(true)
  const [salom, setSalom] = useState(true)
  function delet(i){
    const filterIsm =ismm.filter((item, index)=>{
      return i !== index
    }
    )
    setIsm(filterIsm)
    
  }
  function add(){
    
    
    if( inpVal.trim().length > 0){
      const newIsm=[...ismm, {ism:inpVal, familya:inpVal2, yosh:inpVal3}]
      
      setIsm(newIsm)
      setText(false)
      
   



    }
    else{
     
      alert('error...')

      
    }
  }

  return (
    
    <>
    <div className="App">

     

      <div>

        {  text && <div className='inputDiv'>
      <input type="text" placeholder='New Ism' onChange={(e)=> setInpVal(e.target.value)}/> 
      <input type="text" placeholder='familiya'onChange={(e)=> setInpVal2(e.target.value)}/>
      <input type="number" placeholder='yosh' onChange={(a)=> setInpVal3(a.target.value)} />
      <button onClick={()=> add()}>Add</button>
       </div> }

        <button onClick={()=>(setText(true))}>Show</button>
        <button onClick={()=>(setText(false))}>Hide</button>
        <button onClick={()=>setSalom(true)}>show</button>
        <button onClick={()=>setSalom(false)}>hide</button>
      </div>

    

       { salom && <div>
            { ismm.map( (item,index)=>{
           return(
          <div key={index}>
          <h1>{item. ism}  {item. familya}   {item. yosh}</h1>
          <button onClick={()=> delet(index)}>delete</button>


        </div> 
      )
     })}

       </div> }
       
    
    </div>

  
    </>


)
}

export default App



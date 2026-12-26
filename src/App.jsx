import { useState } from 'react'
import './App.css'
import validator from 'validator';

function App() {
  const [ errorMessage, setErrorMessage ] = useState('');

  const validate = (value) => {
    if(validator.isStrongPassword(value,{
      minLength: '8', minLowercase: '1', minUppercase:'1', minSymbols: '1', minNumbers: '1'
    })){
      setErrorMessage("Is strong Password");
    }
    else{
      setErrorMessage("Is not a strong Password");
    }
  }

  return (
    <>
     <div className="container">
      <h1>Password validator</h1>
      <form>
        <label htmlFor="password">Enter Password:</label>
        <input type='password' id='password' onChange={(e) => 
            validate(e.target.value) 
          }
        />
        { errorMessage=== '' ? null : <span style={{fontWeight: 'bold', color: 'red'}}>
          {errorMessage}</span> 
        }
      </form>
     </div>
    </>
  )
}

export default App

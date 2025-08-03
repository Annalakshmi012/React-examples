import React, { useState } from 'react'

const Form = () => {
    const [formData,setFormData]=useState({
        name:"",
        email:"",
        password:""
    });
    const [submitted,setSubmitted]=useState(false);
    const handleChange=(e)=>{
        const{name,value}=e.target;
        setFormData((prev)=>({
                 ...prev,
                  [name]:value
        }));
      

    };
    const handleSubmit=(e)=>{
        e.preventDefault();
        if(!formData.name||!formData.email||!formData.password){
            alert("Pleses fill out  all fileds");
            return;
        }
        setSubmitted(true);
        console.log("Form Data",formData);

    };

  return (
    <div>
        <h2>React Full Form</h2>
        <form onSubmit={handleSubmit}>
            <div><label>Name:</label>
            <input type="text"
            name="name"
            value={formData.name}
            onChange={handleChange} 
            placeholder='Enter your name'/>
            </div>
            <br />
            <div><label>Email:</label>
            <input type="email"
            name="email"
            value={formData.email}
            onChange={handleChange} 
            placeholder='Enter your email'/>
            </div>
            <br/>
            <div><label>Password:</label>
            <input type="password"
            name="password"
            value={formData.password}
            onChange={handleChange} 
            placeholder='Enter your password'/>
            </div>
            <br/>
            <button type='submit'>submit</button>
        </form>
        <br/>
        {submitted &&(<div><h2>Submit Details</h2>
        <p><strong>Name: </strong>{formData.name}</p>
        <p><strong>Email: </strong>{formData.email}</p></div>)}
    </div>
  )
}

export default Form
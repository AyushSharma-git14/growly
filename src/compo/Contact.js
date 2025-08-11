import React, { useState } from 'react'

function Contact() {
  const[state,setState]=useState({name:'',email:'',phone:'',business:'',message:''})
  const handler=(e)=>{
    setState({...state,[e.target.name]:e.target.value})
  }
  const submit=()=>{
    const{name,email,phone,business,message}=state
    if(name,email,phone,business,message !==''){
      fetch('http://localhost:5000/contact', {
        method: 'POST',
        body: JSON.stringify({name,email,phone,business,message}),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      })
        .then((response) => response.json())
        .then((json) => 
          alert(json.message),
          setState({name:'',email:'',phone:'',business:'',message:''})
      )
        .catch((err)=> console.log(err));

    }
    
  }
  return (
    <>
    {/* <!-- Lead Capture Form --> */}
  <section id="lead-form" class="py-5 bg-light">
    <div class="container">
      <h2 class="text-center mb-4">Get Started with Growly</h2>
      <div class="row justify-content-center">
        <div class="col-lg-6">
          <form class="p-4 bg-white shadow rounded">
            <div class="mb-3">
              <label class="form-label">Name</label>
              <input type="text" class="form-control" required name='name' value={state.name} onChange={handler}/>
            </div>
            <div class="mb-3">
              <label class="form-label">Email</label>
              <input type="email" class="form-control" required name='email' value={state.email} onChange={handler}/>
            </div>
            <div class="mb-3">
              <label class="form-label">Phone</label>
              <input type="number" class="form-control" required  name='phone' value={state.phone} onChange={handler}/>
            </div>
            <div class="mb-3">
              <label class="form-label">Business Type</label>
              <select class="form-select" required name='business' value={state.business} onChange={handler}>
                <option value="">Select...</option>
                <option>E-commerce</option>
                <option>Services</option>
                <option>Retail</option>
                <option>Other</option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label">Message</label>
              <textarea class="form-control" rows="4" required name='message' value={state.message} onChange={handler}></textarea>
            </div>
            <button type="button" class="btn btn-primary w-100" onClick={submit}>Submit</button>
          </form>
        </div>
      </div>
    </div>
  </section>
    </>
  )
}

export default Contact

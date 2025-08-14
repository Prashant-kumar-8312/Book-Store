import React from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import Navbar from './Navbar'



function Contact() {
  
    const {
       register,
       handleSubmit,
       formState: { errors },
     } = useForm()
  
     const onSubmit = (data) => console.log(data)
  return (
    <>
    <Navbar />
   <div className="flex h-screen items-center justify-center">
<div id="my_modal_1" className="border-[2px] shadow-md p-5 rounded-md">
  <div>
    
    <form onSubmit={handleSubmit(onSubmit)} >
    <h3 className="font-bold text-lg"> Contact Us</h3>

     <div className="mt-4 space-y-2">
        <span>Name</span>
        <br />
        <input type="text"
        placeholder="Enter full name"
        className="w-80 px-3 border rounded-md outline-none"
          {...register("Name", { required: true })}
        />
        <br />

           {errors.Name && <span className="text-sm text-red-500">This field is required</span>} 
    </div>


    <div className="mt-4 space-y-2">
        <span>Email</span>
        <br />
        <input type="email"
        placeholder="Enter your email"
        className="w-80 px-3 border rounded-md outline-none"
           {...register("email", { required: true })}
        />
        <br />
           {errors.email && <span className="text-sm text-red-500">This field is required</span>} 
    </div>
  
      {/* { password } */}


      <div className="mt-4 space-y-2">
        <span>Message</span>
        <br />
        <input type="text"
        placeholder="Enter your message"
        className="w-80 px-3 border rounded-md outline-none"
            {...register("Message", { required: true })}
        />
      <br/>
            {errors.Message && <span className="text-sm text-red-500">This field is required</span>} 
    </div>




    {/* <div className="modal-action flex justify-around mt-4">
      {/* <form method="dialog"> */}
        {/* if there is a button in form, it will close the modal */}
         <button className="btn bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200">Submit</button>
        <br />
         {/* <p>Have account?{" "}
            <Link
            to="/"
            className="underline text-blue-500 currsor-pinter" 
            onClick={() => document.getElementById("my_modal_1").showModal()

            }
            >
              Login  */} 
              {/* </Link>{" "} */}
            {/* <Login /> */}
            {/* <Link to="/signup"> */}
            {/* <button>Signup</button>
             </Link> */}

             {/* </p>  */}
      {/* </form> */}

      
    {/* </div> */} 
   </form>   
  </div>
 
</div>



    </div> 
    
    </>


   
  )
}

export default Contact

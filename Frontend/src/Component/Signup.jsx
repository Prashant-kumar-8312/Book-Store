import React from 'react'
import { Link } from 'react-router-dom'
import Login from './Login'
import { useForm } from 'react-hook-form'

function Signup() {

  const {
       register,
       handleSubmit,
       formState: { errors },
     } = useForm()
  
     const onSubmit = (data) => console.log(data)
  return (
    <>
   <div className="flex h-screen items-center justify-center">
<div id="my_modal_1" className="border-[2px] shadow-md p-5 rounded-md">
  <div>
    
    <form onSubmit={handleSubmit(onSubmit)} >
    <h3 className="font-bold text-lg">Signup</h3>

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
        <span>Password</span>
        <br />
        <input type="Password"
        placeholder="Enter Password"
        className="w-80 px-3 border rounded-md outline-none"
            {...register("Password", { required: true })}
        />
      <br/>
            {errors.Password && <span className="text-sm text-red-500">This field is required</span>} 
    </div>




    <div className="modal-action flex justify-around mt-4">
      {/* <form method="dialog"> */}
        {/* if there is a button in form, it will close the modal */}
        <button className="btn bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200">Signup</button>
        <br />
         <p>Have account?{" "}
            <Link
            to="/"
            className="underline text-blue-500 currsor-pinter" 
            onClick={() => document.getElementById("my_modal_1").showModal()

            }
            >
              Login 
              </Link>{" "}
            {/* <Login /> */}
            {/* <Link to="/signup"> */}
            {/* <button>Signup</button>
             </Link> */}

             </p> 
      {/* </form> */}

      
    </div>
   </form>   
  </div>
 
</div>



    </div> 
    
    </>

  
  )
}

export default Signup

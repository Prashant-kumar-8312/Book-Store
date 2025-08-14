import React from 'react';
import Home from './Home/home';
import Course from './Component/Course';
import Courses from './Courses/Courses';
import {Route , Routes} from "react-router-dom";
import Signup from './Component/Signup';
import Contact from './Component/Contact';


function App() {
  return (
    <>
    <Routes >
      <Route path="/" element={<Home/>}/>
      <Route path="/Course" element={<Courses />}/>
       <Route path="/back" element={<Home/>}/>
         <Route path="/signup" element={<Signup/>}/>
        <Route path="/contact" element={<Contact />} />


    </Routes>
   
    </>
  );
}

export default App;

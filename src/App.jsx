import React from 'react'
import BlogForm from './Components/BlogForm'
import { useState } from 'react'
import BlogList from './Components/BlogList';

function App() {
  const[blog,setBlog]=useState([]);
  const[showForm,setShowForm]=useState(false);

  const handleAddBlog=(Newblog)=>{
   setBlog([...blog,Newblog]);
  }
  function handledelete(index){
    const deletedBlogs = blog.filter((blog,i)=> i !== index);
    setBlog(deletedBlogs);
  }
  return (
    <div className='container'>
     <h1>Blog App</h1>
     <button onClick={()=>setShowForm(!showForm)}>{
      showForm ? 'Cancel' : 'Add New Blog'
     }</button>
     
     {showForm && <BlogForm add={handleAddBlog}/>}
     <BlogList blogs={blog} delete={handledelete}/>
    </div>  
  )
}
export default App


import React, { useState } from 'react'

function BlogForm(props) {
  const[title,setTitle]=useState('');
  const[content,setContent]=useState('');

  const handleSubmit=(e)=>{
    e.preventDefault();

    const blogData={
      title, // title: title
      content
    };
    props.add(blogData);

    setTitle('');
    setContent('');
  };
  return (
    <>
   <form onSubmit={handleSubmit}>
    <input type="text" placeholder='Title' 
    value={title}
    onChange={(e)=>setTitle(e.target.value)}
    />
    <textarea placeholder='Content'
    value={content}
    onChange={(e)=>setContent(e.target.value)}
    />
    <button type='submit'>Submit</button>
   </form>
    </>
  )
}
export default BlogForm
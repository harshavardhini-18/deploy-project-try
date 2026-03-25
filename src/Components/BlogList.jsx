import React from 'react'

function BlogList(props) {
  function handledelete(index){
    props.delete(index);
  }
  return (
    <>
    <h2>Blog List</h2>
    {props.blogs.length===0 ? (
      <p>No blogs available.</p>
    ) : (
      <div>
        {props.blogs.map((blog,index)=>(
          <div className="blog" key={index}>
            <h3>{blog.title}</h3>
            <p>{blog.content}</p>
            <button className="dlt"onClick={()=>{handledelete(index)}}>Delete</button>
          </div>
        ))}
      </div>
    )} 
    </>    
  )
}
export default BlogList
import React from 'react'

function AddPost({topic,setTopic,handlesubmit}) {
  return (
    <div>
        <h1>AddPost</h1>
        <form>
            <label>New Topic</label>
            <input type="text" value ={topic} />
            <button type="submit">Add data</button>
        </form>
        </div>
  )
}

export default AddPost
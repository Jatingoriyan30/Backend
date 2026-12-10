import React from 'react'
import "../style/createpost.scss"
import { useState, useRef } from 'react'
import { usePost } from '../hook/usePost'
import { useNavigate } from 'react-router-dom'

const Createpost = () => {

    const [caption, setCaption] = useState("")

    const postImageInputFieldRef = useRef(null)

    const {loading, handleCreatePost} = usePost()
    
    const navigate = useNavigate()

    async function handleSubmit(e){
        e.preventDefault()

        const file = postImageInputFieldRef.current.files[0]

        await handleCreatePost(file, caption)

        navigate("/")
    }

    if(loading){
        return (<main><h1>Creating Post...</h1></main>)
    }
  return (
      <main>
        <div className="form-container">
            <h1>Create Post</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="postImage" className='postImageLabel'>select image</label>
                <input ref={postImageInputFieldRef} type="file" name='postImage' id='postImage' hidden/>
                <input 
                value={caption}
                onChange={(e)=>{setCaption(e.target.value)}}
                type="text" name='caption' id='caption' placeholder='Enter Caption'/>
                <button>Create Post</button>
            </form>
        </div>
      </main>
  )
}

export default Createpost

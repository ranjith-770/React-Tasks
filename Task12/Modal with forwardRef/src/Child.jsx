import React, { forwardRef, useState } from 'react'

    const Child = forwardRef(({onSave, onCancel}, ref) => {
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
    const trimmed = name.trim();
    if(!trimmed) return;

    onSave(trimmed);
    setName("")
    };

    const handleCancel = () => {
        setName("")
        onCancel();
    };

  return (
    <div>
    <dialog ref = {ref}>
    <form onSubmit={handleSubmit}>
        <h2>Add Student</h2>
        <input type='text' placeholder='Enter Student Name' value={name} onChange={(e) => setName(e.target.value)} />
    
    <button type='submit'>Save</button>
    <button type='button' onClick={handleCancel}>Cancel</button>
    </form>
    </dialog>
    </div>
  )
}
) 
export default Child

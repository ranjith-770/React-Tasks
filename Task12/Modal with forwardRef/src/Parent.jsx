import React, { useRef, useState } from 'react'
import Child from './Child'
const Parent = () => {
    const [students, setStudents] = useState(["Ranjith"])
    const modalRef = useRef(null);

    const openModal = () => {
        modalRef.current.showModal()
    }
    const closeModal = () => {
        modalRef.current.close()
    }
    const handleSaveStudent = (newName) => {
        setStudents((prev) => [...prev, newName]);
        closeModal();
    }
  return (
    <div className='container'>
      <h2>Student List</h2>
      <button onClick={openModal}>Add Student</button>

      <ul>{students.map((student, index) => (
            <li key={index}>{student}</li>
      ))}
      </ul>

      <Child   ref={modalRef} onSave={handleSaveStudent} onCancel={closeModal}/>
    </div>
  )
}

export default Parent

import React, {useState} from 'react'

const Map = () => {
    const [books, setBooks] =useState([
        {Id:11, Title:"Malgudi Days", Author:"R.K.Narayan", Pages:113},
        {Id:12, Title:"The God Small Things", Author:"Arundhati Roy", Pages:450},
        {Id:13, Title:"Gitanjali", Author:"Rabindranath Tagore", Pages:225},
        {Id:14, Title:"Midnight's Children", Author:"Salman Rushdie", Pages:555},
        {Id:15, Title:"The Story of My Experiments with Truth", Author:"Mahatma Gandhi", Pages:213},
    ])
  return (
    <div>
      <h2>Book List</h2>
      <ul>
      {books.map((book) => (
        <li key={book.Id}
            style={{
                backgroundColor: book.Pages > 300 ? "red" : "transparent", padding : "10px", marginBottom :"12px"
            }}>
            <p><strong>ID :</strong>{book.Id}</p>
            <p><strong>TITLE :</strong>{book.Title}</p>
            <p><strong>AUTHOR :</strong>{book.Author}</p>
            <p><strong>PAGES :</strong>{book.Pages}</p>
        </li>
      ))}
      </ul>
    </div>
  )
}

export default Map

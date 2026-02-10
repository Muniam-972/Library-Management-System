import data from './data'
import {useState } from 'react';

export default function Dashboard(){
    const [books,setBooks]=useState(data);
    const bookEls = books.map(book =>{
       return <div key={book.id} className='bookElement'>

            <image src={book.image} />
        <div className='bookInfo' >
            <h2>{book.title}</h2>
            <p>{book.author}</p>
        </div>
     
            {book.availability ? <button>Available</button>:<button>Borrowed</button> }
      
        </div>
    })
    return (
        <>
        <div>{bookEls}</div>
        
        </>

    );
}
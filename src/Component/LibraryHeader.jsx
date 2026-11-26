import React from 'react'
import { Link } from 'react-router-dom';

function LibraryHeader() {
    const libraryHeader="LIBRARY MANAGEMENT SYSTEM";

    
    const books=[{
        code:"SENG 0023",
        name:"Master Finance",
        price:"60"

    },
    {
        code:"SENG 2345",
        name:"Software Engineering",
        price:"40"
    },
    {
        code:"SENG 0026",
        name:"Data Structures",
        price:"50"
    }
    ];
       const totalPrice = books.reduce((sum, book) => sum + book.price, 0);

  return (

   // <div>
       // <div><h1>{libraryHeader}</h1></div>
   // <p>Welcome to the Library Management System</p>
    //<div>
        //<h2>
            //List of available books
        //</h2>
        
     //</div>
     //{books.length ===0?(
            //<p> library is empty</p>):(
                //<ul>
                    //{books.map(book=>(<li key={book.code}>this is called{book.name} price with{book.price}</li>))}
               // </ul>
           //// )
           // }
     //<div>

    //<ul>
        //{
            //books.map(book=> (<li key={book.code}>this is called {book.name} price with {book.price}</li>))
        //}
    //</ul>
      
    //</div>
    //<div>The total price for 3 books is 150 $</div>
   // </div>
    <nav> 
     <Link to="/main" style={{paddingRight:"100px"}}>Dashboard</Link>
     <Link to="/" style={{paddingRight:"10px"}}>Login</Link>
     <Link to="/office"style={{paddingRight:"10px"}}>Office</Link>
    </nav>
  )
}

export default LibraryHeader

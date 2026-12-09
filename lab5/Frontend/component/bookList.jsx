import {books} from "./data.js";
import Book from "BookList";
function BookList(){
     return <>
     <ul>
        {
            books.map((item)=> <Book {...item}/>)
        }
     </ul>
     </>
};
export default BookList
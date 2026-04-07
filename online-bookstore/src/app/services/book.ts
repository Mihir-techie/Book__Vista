import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class BookService {

books = [

{
id:1,
title:"Python for Data Science",
author:"John Smith",
price:500,
rating:4.5,
image:"https://m.media-amazon.com/images/I/71VZrjKq9yL.jpg"
},

{
id:2,
title:"Machine Learning Guide",
author:"Andrew Ng",
price:700,
rating:4.7,
image:"https://m.media-amazon.com/images/I/81OthjkJBuL.jpg"
},

{
id:3,
title:"Deep Learning Fundamentals",
author:"Ian Goodfellow",
price:900,
rating:4.8,
image:"https://m.media-amazon.com/images/I/61dJfGZJrAL.jpg"
}

]

getBooks(){

return this.books

}

}
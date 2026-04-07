import { Component } from '@angular/core';
import { BookService } from '../../services/book';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './books.html',
  styleUrl: './books.css'
})

export class BooksComponent {

  books: any = [];

  constructor(private bookService: BookService) {
    this.books = this.bookService.getBooks();
  }

}
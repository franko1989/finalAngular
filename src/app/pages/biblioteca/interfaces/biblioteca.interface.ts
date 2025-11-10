export interface UserResponse {
    books: Book[];
}

export interface Book {
    id:     number;
    title:  string;
    author: string;
    genre:  string;
    stock:  number;
}

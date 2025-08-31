class Books {
    Books=[{name:"maths",pages:"100",writer:"hardysh"}]
    constructor(){}

    


    addBook(newBooks){
        this.Books.push(newBooks);
    }
    getBook(){
return this.Books;
    }
    updateBook(updateBook){
      for (let index = 0; index < array.length; index++) {
        const element = array[index];
        if(updateBook.this==element.this){
          this.Books[index]=updateBook;
        }
        return updateBook;
        
      }

    };
    deleteBook(bookRemove){
         for (let index = 0; index < array.length; index++) {
        const element = array[index];
        if(bookRemove.this==element.this){
            this.Books.pop(element)
        }
        else(){
this.push(element);
        }
        return this.bookRemove;

    }
} }

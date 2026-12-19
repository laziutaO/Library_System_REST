export interface BorrowData {
    id: string;
    bookId: string,
    bookTitle: string,
    libraryId: string,
    libraryName: string,
    userId: string,
    userName: string,
    borrowedDate: string,
    dueDate: string,
    returnedAt?: string,
    isOverdue: boolean;
}


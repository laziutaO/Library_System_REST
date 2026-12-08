export interface BorrowData {
    id: string;
    bookTitle: string;
    libraryId: string;
    borrowedDate: string,
    dueDate: string,
    returnedAt?: string,
    isOverdue: boolean;
}


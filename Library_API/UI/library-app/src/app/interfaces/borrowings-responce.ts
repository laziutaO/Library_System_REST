import { BorrowData } from "./borrow-data";

export interface BorrowingsResponce {
    [borrowing: string]: BorrowData[];
}

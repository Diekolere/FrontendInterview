export type User ={
    id : string;
    name : string;
    email : string;
    passwordHash: string;
}

export const users: User[] = [];

//this was created to simulate a database, in a real application i would have used mongoDB 
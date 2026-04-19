import bcrypt from "bcrypt";


//used during registration
export const hashPassword = async (password: string) => {
    return await bcrypt.hash(password, 10);
};


//used during login
export const comparePassword = async (password: string, hash: string) => {
    return await bcrypt.compare(password, hash);
};
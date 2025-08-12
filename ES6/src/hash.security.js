import bcrypt from "bcryptjs";
export const generateHash = async ({ plaintext ="",saltRound=process.env.SALT}={})=>{
return bcrypt.hashSync(plaintext, parseInt(saltRound))
}


export const compareHash = async ({ plaintext ="", hashvalue ="" }={})=>{

 return bcrypt.compareSync(plaintext,hashvalue)
}
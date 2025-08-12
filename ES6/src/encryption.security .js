import CryptoJS from "crypto-js"
export const generateEncryption = async ({ plaintext ="",secretKey=process.env.ENCRYPTION_KEY}={})=>{
return CryptoJS.AES.encrypt(plaintext,secretKey).toString()   
}


export const decryptEncryption = async ({sipherText="",secretKey=process.env.ENCRYPTION_KEY}={})=>{
return CryptoJS.AES.encrypt(sipherText,secretKey).toString(CryptoJS.enc.Utf8)   

 return bcrypt.compareSync(plaintext,hashvalue)
}
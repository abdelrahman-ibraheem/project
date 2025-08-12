export const sendEmail = ()=>{
const transporter = nodemailer.createTransport({
host:"smtp.ethereal.email",
port: 465,
secure: true,
service:"gmail",
auth:{

user:"anas.route@gmail.com",
pass:"yiuluzulfblsxib"

}
})


const main =async ()=>{
    transporter.sendMail({
from :"sarahaApp<anas.route@gmail.com>"
,to:"anas.route@gmail.com",
subject:"Test Email",
html:"<h1>hello from saraha App </h1>"




    })
}

main().catch(
    (err)=>{
        console.log(err);
        
    }
)

}

import mongoose, { syncIndexes } from "mongoose";

 export   let genderEnum ={male : "male", female:"female" }
 
const userSchema= new mongoose.schema({


    firstName: {type:String,required :true, minlength:2,maxLength:20,message:"Invalidlength"},
     LastName: {type:String,required :true, minlength:2,maxLength:20,message:"InvalidLength" },
     email: {type:String,required :true,unique:true},
     password:{ type:String,required :true},
     gender:{type:String ,required :true ,
        enum:{ values:Object.values(genderEnum),message:"Invalid gender"},
     },
phone: String,
confirmEmail:Date
}, {

    timestamps:true,
    toObject:{virtuals:true},
    toJSON:{virtuals:true},
})
userSchema.virtual("fullName").set(function(value){
    const [firstName,LastName]=value?.split("")||[]
this.set({firstName,LastName})
}).get(function(){
    return this.firstName+ ""+LastName;
})
export const User = mongoose.models.user|| mongoose.model('User', userSchema);
UserModel,syncIndexes()

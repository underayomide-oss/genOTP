const genOTP = () =>{
    const OTP = Math.floor(Math.random()* 9000)

    return OTP;
}
console.log(genOTP())




// const otp = Math.floor(1000 + Math.random() * 9000);
// const otp = Math.floor(Math.random(+ 1000)* 9000)

// console.log(otp)
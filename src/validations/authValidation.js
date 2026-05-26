export const validationForgetPassword = (email) => {
  const errors = {};

  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
    errors.email = "Invalid email";
  }

    return errors;
    
};

export const validationResetPassword = (formaData) => {
    const errors = {}
    
    if(!formaData.password.trim()){
        errors.password = "Password is required"
    }else if(formaData.password.length < 6){
        errors.password = "Password need to be 6 characters or more"
    }

    if(!formaData.confirmPassword.trim()){
        errors.confirmPassword = "Confirm password is required"
    }else if(formaData.password !== formaData.confirmPassword){
        errors.confirmPassword = "Password not matched"
    }

    return errors;
}

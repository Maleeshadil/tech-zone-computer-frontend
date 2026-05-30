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
    }else if(formaData.password.length < 8){
        errors.password = "Password need to be 8 characters or more"
    }

    if(!formaData.confirmPassword.trim()){
        errors.confirmPassword = "Confirm password is required"
    }else if(formaData.password !== formaData.confirmPassword){
        errors.confirmPassword = "Password not matched"
    }

    return errors;
}

export const ValidationUserInfo = (userInfo) => {
    const errors = {}

    if(!userInfo.firstName.trim()){
        errors.firstName = "First name is required"
    }

    if(!userInfo.lastName.trim()){
        errors.lastName = "Last name is required"
    }

    return errors
}

export const validatePasswordChange = (formData) => {
    const errors = {}

    if(!formData.currentPassword){
      errors.currentPassword = "Current password is required"
    }

    if(!formData.newPassword){
      errors.newPassword = "New password is required"
    }else if(formData.newPassword.length < 8){
      errors.newPassword = "New password must be at least 8 characters long"
    }

     if (!formData.confirmPassword) {
       errors.confirmPassword = "Confirm password is required";
     }

    if(formData.newPassword !== formData.confirmPassword){
      errors.confirmPassword = "Passwords do not match"
    }

    return errors
  }

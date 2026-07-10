export const sendToken = (user, statusCode, res, message) => {
  console.log("reg in token");
  const token = user.getJWTToken();


  const options = {
    expires: new Date(
      Date.now() + 1000 * 24 * 60 * 60 * 1000
    ),
    httpOnly: true, // Set httpOnly to true
  };

  res.status(statusCode).cookie("token", token, options).json({
    success: true,
    user,
    message,
    token,
  });
};

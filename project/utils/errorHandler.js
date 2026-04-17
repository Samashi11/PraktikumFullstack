const errorHandler = (
  res,
  error,
  status = 500,
  message = "Terjadi Kesalahan",
) => {
  console.log(error);

  return res.status(status).json({
    success: false,
    message: message,
    error: error,
  });
};

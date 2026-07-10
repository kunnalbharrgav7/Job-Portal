import app from "./app.js";
import cloudinary from "cloudinary";

cloudinary.v2.config({
  cloud_name: "dgqiz01wt",
  api_key: "196216533384329",
  api_secret: "TrnLS4R6Egu66ZBtnTSp8_WWzQY",
});

app.listen(process.env.PORT, () => {
  console.log(`Server running at port ${process.env.PORT}`);
});


const express = require("express");
const multer = require('multer');
const router = express.Router();
const orderdetailcontroller = require("../orderdetail/order.controller");
const upload = multer({ storage: multer.memoryStorage() });

router.put("/order", orderdetailcontroller.updateStatus);
router.get("/order", orderdetailcontroller.getOrder); 

router.post('/upload-image', upload.single('CompletePhoto'), orderdetailcontroller.uploadImageToDB);
router.get('/image/:id', orderdetailcontroller.getImageFromDB);
router.get('/complete/:id', orderdetailcontroller.getCompleteDetail);

module.exports = router;
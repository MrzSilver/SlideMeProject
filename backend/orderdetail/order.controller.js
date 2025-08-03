// order.controller.js
const db = require("../db/index.js"); // เชื่อมต่อฐานข้อมูล MySQL

const multer = require('multer');
const storage = multer.memoryStorage(); // เก็บไฟล์ไว้ใน memory
const upload = multer({ storage });


// Update order status
exports.updateStatus = async (req, res) => {
    const { orderId } = req.query; // Get orderId from query parameters
    console.log('orderId', orderId)

    if (!orderId) {
        return res.status(400).json({ error: "Order ID and status are required" });
    }

    try {
        const query = `UPDATE orderdetail SET Status = "Order Cancel" WHERE OrderDetail_ID = ?`;
        const result = await db.query(query, [ orderId]);


        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Order not found" });
        }

        res.status(200).json({ message: "Order status updated successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "An error occurred while updating the order status" });
    }
};

// Get Order_Budget from orderdetail table
exports.getOrder = async (req, res) => {
    const { orderId } = req.query; // Get orderId from query parameters
    
    if (!orderId) {
        return res.status(400).json({ error: "Order ID is required" });
    }

    try {
        const query = `SELECT * FROM orderdetail WHERE OrderDetail_ID = ?`;
        const [rows] = await db.query(query, [orderId]);

        if (rows.length === 0) {
            return res.status(404).json({ error: "Order not found" });
        }

        res.status(200).json(rows[0]); // Return the first row of the result
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "An error occurred while retrieving the order budget" });
    }
};


// Get image from orderdetail table
exports.uploadImageToDB = async (req, res) => {
    try {
      const { orderId } = req.body;
      const file = req.file;
  
      if (!file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }
  
      const imageBuffer = file.buffer;
      const mimeType = file.mimetype;
  
      await db.query(
        'UPDATE OrderDetail SET CompletePhoto = ?, PhotoMimeType = ? WHERE OrderDetail_ID = ?',
        [imageBuffer, mimeType, orderId]
      );
  
      res.json({ message: 'Image uploaded to DB successfully' });
    } catch (err) {
      console.error('Upload error:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  };

// To get image from orderdetail table
exports.getImageFromDB = async (req, res) => {
    try {
      const { id } = req.params;
  
      const [rows] = await db.query(
        'SELECT CompletePhoto, PhotoMimeType FROM OrderDetail WHERE OrderDetail_ID = ?',
        [id]
      );
  
      if (!rows.length || !rows[0].CompletePhoto) {
        return res.status(404).json({ error: 'Image not found' });
      }
  
      res.set('Content-Type', rows[0].PhotoMimeType);
      res.send(rows[0].CompletePhoto);
    } catch (err) {
      console.error('Fetch image error:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  };
  
// Get CompleteDetail from orderdetail table
exports.getCompleteDetail = async (req, res) => {
    const { id } = req.params; // Get id from query parameters

    if (!id) {
        return res.status(400).json({ error: "Order ID is required" });
    }

    try {
        const query = `SELECT CompleteDetail FROM orderdetail WHERE OrderDetail_ID = ?`;
        const [rows] = await db.query(query, [id]);

        if (rows.length === 0) {
            return res.status(404).json({ error: "Order not found" });
        }

        res.status(200).json({ completeDetail: rows[0].CompleteDetail });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "An error occurred while retrieving the complete detail" });
    }
};
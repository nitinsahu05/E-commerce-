const BankDetails = require("../../models/BankDetails");

// GET bank details (always returns single document)
const getBankDetails = async (req, res) => {
  try {
    let bankDetails = await BankDetails.findOne();
    if (!bankDetails) {
      bankDetails = await BankDetails.create({});
    }
    res.status(200).json({ success: true, data: bankDetails });
  } catch (e) {
    console.log(e);
    res.status(500).json({ success: false, message: "Error fetching bank details" });
  }
};

// PUT update bank details
const updateBankDetails = async (req, res) => {
  try {
    const {
      accountHolder,
      bankName,
      accountNumber,
      ifscCode,
      branch,
      razorpayKeyId,
      razorpayKeySecret,
      upiId,
    } = req.body;

    let bankDetails = await BankDetails.findOne();

    if (!bankDetails) {
      bankDetails = new BankDetails({});
    }

    bankDetails.accountHolder = accountHolder || bankDetails.accountHolder;
    bankDetails.bankName = bankName || bankDetails.bankName;
    bankDetails.accountNumber = accountNumber || bankDetails.accountNumber;
    bankDetails.ifscCode = ifscCode || bankDetails.ifscCode;
    bankDetails.branch = branch || bankDetails.branch;
    bankDetails.razorpayKeyId = razorpayKeyId || bankDetails.razorpayKeyId;
    if (razorpayKeySecret) {
      bankDetails.razorpayKeySecret = razorpayKeySecret;
    }
    bankDetails.upiId = upiId || bankDetails.upiId;

    await bankDetails.save();

    res.status(200).json({ success: true, data: bankDetails });
  } catch (e) {
    console.log(e);
    res.status(500).json({ success: false, message: "Error updating bank details" });
  }
};

module.exports = { getBankDetails, updateBankDetails };

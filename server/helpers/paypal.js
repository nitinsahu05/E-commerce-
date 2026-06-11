const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: process.env.PAYPAL_MODE || "sandbox",
  client_id: process.env.PAYPAL_CLIENT_ID || "demo_client_id",
  client_secret: process.env.PAYPAL_CLIENT_SECRET || "demo_client_secret",
});

module.exports = paypal;

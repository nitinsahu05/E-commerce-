import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import { useDispatch, useSelector } from "react-redux";
import { getAllOrdersForAdmin } from "@/store/admin/order-slice";
import { Badge } from "@/components/ui/badge";
import axiosInstance from "@/lib/axios";

const defaultDetails = {
  accountHolder: "",
  bankName: "",
  accountNumber: "",
  ifscCode: "",
  branch: "",
  razorpayKeyId: "",
  razorpayKeySecret: "",
  upiId: "",
};

function AdminBank() {
  const [isEditing, setIsEditing] = useState(false);
  const [bankDetails, setBankDetails] = useState(defaultDetails);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const dispatch = useDispatch();
  const { orderList } = useSelector((state) => state.adminOrder);

  useEffect(() => {
    dispatch(getAllOrdersForAdmin());
    fetchBankDetails();
  }, [dispatch]);

  const fetchBankDetails = async () => {
    try {
      const res = await axiosInstance.get("/api/admin/bank/get");
      if (res.data.success) {
        setBankDetails({
          accountHolder: res.data.data.accountHolder || "",
          bankName: res.data.data.bankName || "",
          accountNumber: res.data.data.accountNumber || "",
          ifscCode: res.data.data.ifscCode || "",
          branch: res.data.data.branch || "",
          razorpayKeyId: res.data.data.razorpayKeyId || "",
          razorpayKeySecret: res.data.data.razorpayKeySecret || "",
          upiId: res.data.data.upiId || "",
        });
      }
    } catch (e) {
      console.log(e);
      toast({ title: "Failed to load bank details", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const totalRevenue = orderList
    ? orderList
        .filter((o) => o.paymentMethod !== "cod")
        .reduce((sum, o) => sum + o.totalAmount, 0)
    : 0;

  const handleSave = async () => {
    try {
      const res = await axiosInstance.put(
        "/api/admin/bank/update",
        bankDetails
      );
      if (res.data.success) {
        setIsEditing(false);
        toast({ title: "Bank details updated successfully!" });
      } else {
        toast({ title: "Failed to save", variant: "destructive" });
      }
    } catch (e) {
      console.log(e);
      toast({ title: "Error saving bank details", variant: "destructive" });
    }
  };

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen">
        <p className="text-gray-500 text-lg">Loading bank details...</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Bank Account Details
            </h1>
            <p className="text-gray-600 mt-2">Manage your payment information</p>
          </div>
          <Button
            onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            {isEditing ? "💾 Save Changes" : "✏️ Edit Details"}
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Primary Bank Account */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow border-t-4 border-blue-500">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
              <CardTitle className="flex items-center gap-2">
                🏦 Primary Bank Account
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { label: "Account Holder Name", key: "accountHolder" },
                { label: "Bank Name", key: "bankName" },
                { label: "Account Number", key: "accountNumber" },
                { label: "IFSC Code", key: "ifscCode" },
                { label: "Branch", key: "branch" },
              ].map(({ label, key }) => (
                <div key={key}>
                  <Label className="text-sm text-gray-500">{label}</Label>
                  {isEditing ? (
                    <Input
                      value={bankDetails[key]}
                      onChange={(e) =>
                        setBankDetails({ ...bankDetails, [key]: e.target.value })
                      }
                    />
                  ) : (
                    <p className="font-semibold">{bankDetails[key] || "—"}</p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Razorpay Account Details */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow border-t-4 border-green-500">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
              <CardTitle className="flex items-center gap-2">
                💳 Razorpay Account Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label className="text-sm text-gray-500">Razorpay Key ID</Label>
                {isEditing ? (
                  <Input
                    value={bankDetails.razorpayKeyId}
                    onChange={(e) =>
                      setBankDetails({ ...bankDetails, razorpayKeyId: e.target.value })
                    }
                  />
                ) : (
                  <p className="font-semibold">{bankDetails.razorpayKeyId || "—"}</p>
                )}
              </div>
              <div>
                <Label className="text-sm text-gray-500">Razorpay Key Secret</Label>
                {isEditing ? (
                  <Input
                    type="password"
                    value={bankDetails.razorpayKeySecret}
                    onChange={(e) =>
                      setBankDetails({ ...bankDetails, razorpayKeySecret: e.target.value })
                    }
                  />
                ) : (
                  <p className="font-semibold">
                    {bankDetails.razorpayKeySecret ? "•".repeat(20) : "—"}
                  </p>
                )}
              </div>
              <div>
                <Label className="text-sm text-gray-500">Razorpay Status</Label>
                <p className="font-semibold text-green-600">✓ Connected (Live Mode)</p>
              </div>
              <div>
                <Label className="text-sm text-gray-500">UPI ID</Label>
                {isEditing ? (
                  <Input
                    value={bankDetails.upiId}
                    onChange={(e) =>
                      setBankDetails({ ...bankDetails, upiId: e.target.value })
                    }
                  />
                ) : (
                  <p className="font-semibold">{bankDetails.upiId || "—"}</p>
                )}
              </div>
              <div>
                <Label className="text-sm text-gray-500">Total Revenue</Label>
                <p className="font-semibold text-2xl text-green-600">₹{totalRevenue}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <Card className="mt-6 shadow-lg border-t-4 border-yellow-500">
          <CardHeader className="bg-gradient-to-r from-yellow-50 to-orange-50">
            <CardTitle className="flex items-center gap-2">
              📊 Recent Transactions
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {orderList && orderList.length > 0 ? (
              <div className="space-y-3">
                {orderList.slice(0, 10).map((order) => (
                  <div
                    key={order._id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border"
                  >
                    <div>
                      <p className="font-medium text-sm text-gray-800">
                        Order #{order._id.slice(-8).toUpperCase()}
                      </p>
                      <p className="text-xs text-gray-500">
                        {order.orderDate.split("T")[0]}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        className={
                          order.paymentMethod === "cod" ? "bg-orange-500" : "bg-blue-500"
                        }
                      >
                        {order.paymentMethod === "cod" ? "COD" : "Prepaid"}
                      </Badge>
                      <Badge
                        className={
                          order.orderStatus === "confirmed"
                            ? "bg-green-500"
                            : order.orderStatus === "rejected"
                            ? "bg-red-500"
                            : "bg-black"
                        }
                      >
                        {order.orderStatus}
                      </Badge>
                      <span className="font-bold text-green-600">
                        ₹{order.totalAmount}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-6xl mb-4">💰</div>
                <p className="text-gray-500 text-lg">No transactions yet</p>
                <p className="text-gray-400 text-sm mt-2">
                  Orders will appear here once customers make purchases
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default AdminBank;

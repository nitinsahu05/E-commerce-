import CommonForm from "@/components/common/form";
import { useToast } from "@/components/ui/use-toast";
import { loginUser } from "@/store/auth-slice";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const initialState = {
  email: "",
  password: "",
};

function AdminLogin() {
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();
  const { toast } = useToast();
  const navigate = useNavigate();

  function onSubmit(event) {
    event.preventDefault();

    dispatch(loginUser(formData)).then((data) => {
      if (data?.payload?.success) {
        if (data?.payload?.user?.role === "admin") {
          toast({
            title: "Admin login successful",
          });
          navigate("/admin/dashboard");
        } else {
          toast({
            title: "Access denied. Admin privileges required.",
            variant: "destructive",
          });
        }
      } else {
        toast({
          title: data?.payload?.message,
          variant: "destructive",
        });
      }
    });
  }

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex items-center justify-center flex-1 bg-gradient-to-br from-purple-600 to-pink-600 px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8 bg-white rounded-xl shadow-2xl p-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-2">
              Admin Portal
            </h1>
            <p className="text-gray-600">Sign in to access admin dashboard</p>
          </div>
          <CommonForm
            formControls={[
              {
                name: "email",
                label: "Email",
                placeholder: "Enter your admin email",
                componentType: "input",
                type: "email",
              },
              {
                name: "password",
                label: "Password",
                placeholder: "Enter your password",
                componentType: "input",
                type: "password",
              },
            ]}
            buttonText="Sign In as Admin"
            formData={formData}
            setFormData={setFormData}
            onSubmit={onSubmit}
          />
          <p className="text-center text-sm text-gray-600 mt-4">
            Not an admin?{" "}
            <Link
              to="/auth/login"
              className="font-medium text-purple-600 hover:text-purple-500"
            >
              Go to user login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;

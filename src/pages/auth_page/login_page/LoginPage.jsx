import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import "./LoginPage.css";
import { useNavigate } from "react-router-dom";
import { userLogin } from "../../../apis/authApis";
import { setLocalStorageData } from "../../../helpers/LocalStorageHelper";
import { toast } from "react-toastify";
import { apiResponseHandler } from "../../../helpers/ApiResponseHandlerHelper";

const LoginPage = () => {
  const navigation = useNavigate();
  const initialValues = {
    user_name: "",
    password: "",
  };

  const validationSchema = Yup.object({
    user_name: Yup.string().required("Username is required"),
    password: Yup.string().required("Password is required"),
  });

  const onSubmit = (values) => {
    userLogin(values)
      .then((response) => {
        setLocalStorageData(response?.token);
        navigation("/home_page");
      })
      .catch((error) => {
        apiResponseHandler(error)
      });
  };

  return (
    <div className="login-page-container">
      <div className="login-page-box">
        <h2 className="login-page-title">Login</h2>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={onSubmit}
        >
          <Form>
            <div className="login-page-form-group">
              <label className="login-page-label">Username</label>
              <Field type="text" name="user_name" className="login-page-input" />
              <ErrorMessage
                name="user_name"
                component="div"
                className="login-page-error"
              />
            </div>

            <div className="login-page-form-group">
              <label className="login-page-label">Password</label>
              <Field
                type="password"
                name="password"
                className="login-page-input"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="login-page-error"
              />
            </div>

            <button type="submit" className="login-page-btn">Login</button>
          </Form>
        </Formik>
        <p className="login-page-bottom-text">
          Create New Account ? <span onClick={()=>{
            navigation("/signup")
          }} className="login-page-link">SignUp</span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;

import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import "./SignUpPage.css";
import { useNavigate } from "react-router-dom";
import { createNewUser } from "../../../apis/authApis";
import { apiResponseHandler } from "../../../helpers/ApiResponseHandlerHelper";

const SignUpPage = () => {
  const navigation = useNavigate();
  const initialValues = {
    name: "",
    user_name: "",
    email: "",
    password: "",
    confirmPassword: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    user_name: Yup.string().required("Username is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Minimum 6 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm Password is required"),
  });

  const handleSubmit = (values) => {
    console.log("Form Data:", values);
    createNewUser(values)
      .then((response) => {
        apiResponseHandler(response);
        navigation("/login");
      })
      .catch((error) => {
        apiResponseHandler(error);
      });
  };

  return (
    <div className="signup-page-container">
      <div className="signup-page-box">
        <h2 className="signup-page-title">Sign Up</h2>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form className="signup-page-form">
            <div className="signup-page-form-group">
              <label className="signup-page-label">Name</label>
              <Field name="name" type="text" className="signup-page-input" />
              <ErrorMessage
                name="name"
                component="div"
                className="signup-page-error"
              />
            </div>

            <div className="signup-page-form-group">
              <label className="signup-page-label">Username</label>
              <Field
                name="user_name"
                type="text"
                className="signup-page-input"
              />
              <ErrorMessage
                name="user_name"
                component="div"
                className="signup-page-error"
              />
            </div>

            <div className="signup-page-form-group">
              <label className="signup-page-label">Email</label>
              <Field name="email" type="email" className="signup-page-input" />
              <ErrorMessage
                name="email"
                component="div"
                className="signup-page-error"
              />
            </div>

            <div className="signup-page-form-group">
              <label className="signup-page-label">Password</label>
              <Field
                name="password"
                type="password"
                className="signup-page-input"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="signup-page-error"
              />
            </div>

            <div className="signup-page-form-group">
              <label className="signup-page-label">Confirm Password</label>
              <Field
                name="confirmPassword"
                type="password"
                className="signup-page-input"
              />
              <ErrorMessage
                name="confirmPassword"
                component="div"
                className="signup-page-error"
              />
            </div>

            <button type="submit" className="signup-page-btn">
              Sign Up
            </button>
          </Form>
        </Formik>

        <p className="signup-page-bottom-text">
          Already have an account?{" "}
          <span
            onClick={() => {
              navigation("/login");
            }}
            className="signup-page-link"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;

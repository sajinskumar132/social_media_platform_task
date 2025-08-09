import React, { useState, useRef, useEffect } from "react";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { FaPaperclip } from "react-icons/fa";
import "./FeedForm.css";
import { getFeedById } from "../../../../../../apis/feedApis";
import { apiResponseHandler } from "../../../../../../helpers/ApiResponseHandlerHelper";

function FeedForm({ edit_feed_id, onSubmit }) {
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const fileInputRef = useRef(null);
  const [initialValues, setInitialValue] = useState({ description: "" });

  const validationSchema = Yup.object({
    description: Yup.string().required("Description is required"),
  });

  useEffect(() => {
    if (edit_feed_id) {
      GetFeedById();
    }
  }, [edit_feed_id]);

  const GetFeedById = () => {
    getFeedById(edit_feed_id)
      .then((response) => {
        setInitialValue({
          description: response?.data?.upp_description || "",
        });
        setFilePreview(
          response?.data?.upp_attachment
            ? `http://localhost:5000/${response.data.upp_attachment.replace(
                /\\/g,
                "/"
              )}`
            : null
        );
      })
      .catch((error) => {
        apiResponseHandler(error);
      });
  };
  // Custom toolbar component id (for Quill)
  const TOOLBAR_ID = "feed-form-toolbar";

  const modules = {
    toolbar: {
      container: `#${TOOLBAR_ID}`,
      handlers: {
        attachment: () => {
          fileInputRef.current?.click();
        },
      },
    },
  };

  const formats = [
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    "bullet",
    "link",
    "attachment", // custom button
  ];

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setFilePreview(URL.createObjectURL(selectedFile));
    }
  };

  const removeFile = () => {
    setFile(null);
    setFilePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = null;
  };
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      enableReinitialize={true}
      onSubmit={(values) => {
        const formData = new FormData();
        formData.append("description", values.description);
        if (filePreview && edit_feed_id) {
          const prefix = "process.env.REACT_APP_API_ROOT_URL";
          const cleanedPreview = filePreview.startsWith(prefix)
            ? filePreview.slice(prefix.length)
            : filePreview;

          formData.append("use_exist_attached", cleanedPreview);
        }
        if (file) formData.append("attachment", file);
        onSubmit(formData);
      }}
    >
      {({ setFieldValue, values }) => (
        <Form className="feed-form-form">
          {/* Custom Toolbar */}
          <div id={TOOLBAR_ID} className="feed-form-toolbar">
            <select
              className="ql-header"
              defaultValue=""
              onChange={(e) => e.persist()}
            >
              <option value="1" />
              <option value="2" />
              <option value="" />
            </select>
            <button className="ql-bold" aria-label="Bold" />
            <button className="ql-italic" aria-label="Italic" />
            <button className="ql-underline" aria-label="Underline" />
            <button
              className="ql-list"
              value="ordered"
              aria-label="Ordered List"
            />
            <button
              className="ql-list"
              value="bullet"
              aria-label="Bullet List"
            />
            <button className="ql-link" aria-label="Link" />
            {/* Custom attachment button */}
            <button className="ql-attachment" aria-label="Add Attachment">
              <FaPaperclip />
            </button>
          </div>

          {/* ReactQuill editor */}
          <div className="feed-form-quill-container" tabIndex={0}>
            <ReactQuill
              key={initialValues.description}
              value={values.description}
              onChange={(content) => setFieldValue("description", content)}
              modules={modules}
              formats={formats}
              placeholder="Enter content here..."
              className="feed-form-quill"
              style={{ minHeight: "150px" }}
            />
          </div>

          <ErrorMessage
            name="description"
            component="div"
            className="feed-form-error"
          />

          {/* Hidden file input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="feed-form-file-input"
          />

          {/* Image Preview */}
          {filePreview && (
            <div className="feed-form-image-preview-container">
              <img
                src={filePreview}
                alt="Preview"
                className="feed-form-image-preview"
              />
              <button
                type="button"
                onClick={removeFile}
                className="feed-form-image-remove-btn"
                aria-label="Remove image"
              >
                ✕
              </button>
            </div>
          )}

          {/* Submit Button */}
          <button type="submit" className="feed-form-submit-btn">
            {edit_feed_id ? "Edit" : ""} Post
          </button>
        </Form>
      )}
    </Formik>
  );
}

export default FeedForm;

import React, { useEffect, useState } from "react";
import {
  FaHome,
  FaEnvelope,
  FaBell,
  FaUserFriends,
  FaSearch,
  FaUser,
  FaUserCircle,
} from "react-icons/fa";
import "./CustomHeader.css";
import { IoMdLogOut } from "react-icons/io";
import { clearLocalStorageData } from "../../helpers/LocalStorageHelper";
import { useNavigate } from "react-router-dom";
import { getUserDetails } from "../../apis/authApis";
import { apiResponseHandler } from "../../helpers/ApiResponseHandlerHelper";

function CustomHeader() {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState(null);
  useEffect(() => {
    getuserDetails();
  }, []);

  const getuserDetails = () => {
    getUserDetails()
      .then((response) => {
        setUserDetails(response?.data);
      })
      .catch((error) => {
        apiResponseHandler(error);
      });
  };

  return (
    <div className="custom-header">
      <div className="custom-header-left">
        <h2 className="custom-header-logo">Social</h2>
      </div>

      <div className="custom-header-center">
        <nav className="custom-header-nav-links">
          <div
            onClick={() => {
              navigate("/home_page/feed");
            }}
          >
            <FaHome /> Home
          </div>
          <div
            onClick={() => {
              navigate("/home_page/feed");
            }}
          >
            <FaEnvelope /> Messages
          </div>
          <div
            onClick={() => {
              navigate("/home_page/feed");
            }}
          >
            <FaBell /> Notifications
          </div>
          <div
            onClick={() => {
              navigate("/home_page/feed");
            }}
          >
            <FaUserFriends /> My Network
          </div>
          <div
            onClick={() => {
              navigate("/home_page/feed");
            }}
          >
            <FaUser /> Profile
          </div>
        </nav>
      </div>

      <div className="custom-header-right">
        <div className="custom-header-search-box">
          <FaSearch className="custom-header-search-icon" />
          <input type="text" placeholder="Search..." />
        </div>
        <div className="custom-header-right">
          <FaUserCircle size={40} />
          <div>
            <p className="custom-header-user-name">{userDetails?.upd_name}</p>
            <p className="custom-header-user-email">
              {userDetails?.upd_email_id}
            </p>
          </div>
        </div>
        <div
          className="custom-header-logout"
          style={{ cursor: "pointer" }}
          onClick={() => {
            clearLocalStorageData();
            navigate("/login");
          }}
        >
          <IoMdLogOut size={30} />
        </div>
      </div>
    </div>
  );
}

export default CustomHeader;

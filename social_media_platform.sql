-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 09, 2025 at 10:22 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `social_media_platform`
--

DELIMITER $$
--
-- Procedures
--
CREATE DEFINER=`root`@`localhost` PROCEDURE `add_comment` (IN `user_id` INT, IN `post_id` INT, IN `comment` VARCHAR(255))   INSERT INTO `user_post_comment` (upc_user_id,upc_post_id,upc_comment) VALUES (user_id,post_id,comment)$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `create_new_feed` (IN `user_id` INT, IN `description` VARCHAR(1000), IN `attachment` VARCHAR(255))   INSERT INTO `user_post_page` (upp_user_id,upp_description,upp_attachment) VALUES (user_id,description,attachment)$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `create_new_user` (IN `name` VARCHAR(50), IN `user_name` VARCHAR(20), IN `email_id` VARCHAR(255), IN `password` VARCHAR(255), IN `role` INT, IN `status` INT)   INSERT INTO `user_profile_details` (
upd_name,
upd_user_name,
upd_email_id,
upd_password,
upd_role,
upd_status) VALUES (
name,
user_name,
email_id,
password,
role,
status
)$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `delete_comment` (IN `comment_id` INT)   DELETE FROM `user_post_comment` WHERE upc_id = comment_id$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `delete_post` (IN `post_id` INT)   BEGIN
 DELETE FROM `user_post_likes` WHERE upl_post_id = post_id;
 DELETE FROM `user_post_comment` WHERE upc_post_id = post_id;
 DELETE FROM `user_post_page` WHERE upp_id = post_id;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `get_all_feeds` (IN `user_id` INT)   SELECT 
  upd.upd_name,
  upd.upd_profile_pic,
  upp.upp_id,
  upp.upp_description,
  upp.upp_attachment,
  IFNULL(likes.like_count, 0) AS like_count,
  IFNULL(comments.comment_count, 0) AS comment_count,
  
  CASE 
    WHEN EXISTS (
      SELECT 1
      FROM user_post_likes AS upl2
      WHERE upl2.upl_post_id = upp.upp_id AND upl2.upl_user_id = user_id
    ) THEN 1
    ELSE 0
  END AS user_liked,
  
  CASE 
    WHEN upp.upp_user_id = user_id THEN 1
    ELSE 0
  END AS is_created_current_user,
  
  upp.upp_created_date
FROM user_post_page AS upp
LEFT JOIN user_profile_details AS upd ON upp.upp_user_id = upd.upd_id

LEFT JOIN (
  SELECT upl_post_id, COUNT(*) AS like_count
  FROM user_post_likes
  GROUP BY upl_post_id
) AS likes ON likes.upl_post_id = upp.upp_id

LEFT JOIN (
  SELECT upc_post_id, COUNT(*) AS comment_count
  FROM user_post_comment
  GROUP BY upc_post_id
) AS comments ON comments.upc_post_id = upp.upp_id

ORDER BY upp.upp_created_date DESC$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `get_comment` (IN `user_id` INT, IN `post_id` INT)   SELECT 
upc_id,
upc_user_id,
upc_post_id,
upc_comment,
upc_created_at,
upd_name,
upd_profile_pic,
CASE 
WHEN upc_user_id = user_id THEN 1 ELSE 0 END AS is_commented_current_user
FROM `user_post_comment`
LEFT JOIN `user_profile_details` ON upc_user_id = upd_id
WHERE  upc_post_id = post_id 
GROUP BY upc_created_at DESC$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `get_post_by_id` (IN `post_id` INT)   SELECT * FROM `user_post_page` WHERE upp_id = post_id$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `get_user_by_user_name` (IN `user_name` VARCHAR(20))   SELECT *  FROM `user_profile_details` WHERE LOWER(upd_user_name) = LOWER(user_name)$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `get_user_details` (IN `user_id` INT)   SELECT 
upd_id,
upd_name,
upd_user_name,
upd_email_id,
upd_profile_pic
FROM `user_profile_details` WHERE upd_id = user_id$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `toggle_post_like` (IN `user_id` INT, IN `post_id` INT)   BEGIN
    IF EXISTS (
        SELECT * FROM `user_post_likes` 
        WHERE upl_user_id =user_id AND upl_post_id = post_id
    ) THEN
        DELETE FROM user_post_likes 
        WHERE upl_user_id = user_id AND upl_post_id = post_id;
    ELSE
        INSERT INTO user_post_likes (upl_user_id, upl_post_id) 
        VALUES (user_id,post_id);
    END IF;
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `update_post` (IN `post_id` INT, IN `description` VARCHAR(1000), IN `attachment` VARCHAR(255))   UPDATE `user_post_page` SET
upp_description=description,
upp_attachment=attachment
WHERE upp_id = post_id$$

DELIMITER ;

-- --------------------------------------------------------

--
-- Table structure for table `user_post_comment`
--

CREATE TABLE `user_post_comment` (
  `upc_id` int(11) NOT NULL,
  `upc_user_id` int(11) NOT NULL,
  `upc_post_id` int(11) NOT NULL,
  `upc_comment` varchar(255) NOT NULL,
  `upc_created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_post_comment`
--

INSERT INTO `user_post_comment` (`upc_id`, `upc_user_id`, `upc_post_id`, `upc_comment`, `upc_created_at`) VALUES
(1, 1, 4, 'No no nooo. Please don\'t give us hope 🥹😭 Kailash Parmar Anangsha Alomyan', '2025-08-09 17:03:41'),
(2, 1, 4, 'johndoe', '2025-08-09 17:10:15'),
(3, 1, 3, 'Other than the Salary account, it\'s not a good move 😕', '2025-08-09 17:16:12'),
(4, 6, 4, 'xaxa', '2025-08-09 17:22:23'),
(5, 6, 4, 'edr', '2025-08-09 17:27:16'),
(6, 6, 6, 'This is my first comment', '2025-08-09 18:17:44');

-- --------------------------------------------------------

--
-- Table structure for table `user_post_likes`
--

CREATE TABLE `user_post_likes` (
  `upl_id` int(11) NOT NULL,
  `upl_user_id` int(11) NOT NULL,
  `upl_post_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_post_likes`
--

INSERT INTO `user_post_likes` (`upl_id`, `upl_user_id`, `upl_post_id`) VALUES
(4, 1, 4),
(10, 6, 1),
(17, 6, 2),
(21, 6, 4);

-- --------------------------------------------------------

--
-- Table structure for table `user_post_page`
--

CREATE TABLE `user_post_page` (
  `upp_id` int(11) NOT NULL,
  `upp_user_id` int(11) NOT NULL,
  `upp_description` varchar(1000) NOT NULL,
  `upp_attachment` varchar(255) DEFAULT NULL,
  `upp_created_date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_post_page`
--

INSERT INTO `user_post_page` (`upp_id`, `upp_user_id`, `upp_description`, `upp_attachment`, `upp_created_date`) VALUES
(1, 1, '<p>axxa</p>', 'uploads\\1754748947097-Gemini_Generated_Image_vod1prvod1prvod1.png', '2025-08-09 14:15:49'),
(2, 1, '<p><strong style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0.9);\">Applied to Zepto for a job. They asked my salary expectations. 😅</strong></p><p><br></p><p><span style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0.9);\">Base Salary: 20 LPA</span></p><p><span style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0.9);\">Processing Briefs Fee: 2 LPA</span></p><p><span style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0.9);\">Email Fee: 2 LPA</span></p><p><span style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0.9);\">Stress Surge Fee: 8 LPA</span></p><p><span style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0.9);\">Late Night Handling Charge: 4 LPA</span></p><p><span style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0.9);\">Delivery Fee: 4L (Add base salary worth 3L to get free delivery)</span></p><p><br></p><p><span style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0', NULL, '2025-08-09 14:17:09'),
(3, 1, '<p><span style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0.9);\">Applied to Zepto for a job. They asked my salary expectations. 😅</span></p><p><br></p><p><span style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0.9);\">Base Salary: 20 LPA</span></p><p><span style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0.9);\">Processing Briefs Fee: 2 LPA</span></p><p><span style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0.9);\">Email Fee: 2 LPA</span></p><p><span style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0.9);\">Stress Surge Fee: 8 LPA</span></p><p><span style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0.9);\">Late Night Handling Charge: 4 LPA</span></p><p><span style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0.9);\">Delivery Fee: 4L (Add base salary worth 3L to get free delivery)</span></p><p><br></p><p><span style=\"background-color: rgb(255, 255, 255); color: rgba(0, 0, 0, 0.9);', 'uploads\\1754749908351-Gemini_Generated_Image_ta8ilzta8ilzta8i.png', '2025-08-09 14:31:48'),
(4, 1, '<p>#cwfcw</p>', NULL, '2025-08-09 14:45:17'),
(5, 6, '<p>xxaxaxaxaxaxa</p>', 'uploads\\1754761959217-Gemini_Generated_Image_yywnf3yywnf3yywn.png', '2025-08-09 17:52:39'),
(6, 6, '<p><strong>xaxax xscsochschskhckjlhckjhkjwhvkjwhvk dvsvswegeg.knkjgrnkjeghkjhjkjhkjhkjhkjh</strong></p><p>lkvnklsnklsn</p><p>;smvkls</p><p>nlsk</p><p>nlksm</p><p>snlms</p><p>j;lm</p><p><br></p><p>k\'k\'sk\';sk</p><p><br></p><p>Link - <a href=\"http://localhost:5000/uploads/1754749908351-Gemini_Generated_Image_ta8ilzta8ilzta8i.png\" rel=\"noopener noreferrer\" target=\"_blank\">http://localhost:5000/uploads/1754749908351-Gemini_Generated_Image_ta8ilzta8ilzta8i.png</a></p>', 'uploads\\1754768874003-Gemini_Generated_Image_4tjmnb4tjmnb4tjm.png', '2025-08-09 18:04:14'),
(9, 6, '<p>dqdqdqdqdqd</p>', 'uploads\\1754768884890-Gemini_Generated_Image_4tjmnb4tjmnb4tjm.png', '2025-08-09 19:48:04');

-- --------------------------------------------------------

--
-- Table structure for table `user_profile_details`
--

CREATE TABLE `user_profile_details` (
  `upd_id` int(11) NOT NULL,
  `upd_name` varchar(50) NOT NULL,
  `upd_user_name` varchar(20) NOT NULL,
  `upd_email_id` varchar(255) NOT NULL,
  `upd_password` varchar(255) NOT NULL,
  `upd_role` int(11) NOT NULL DEFAULT 1,
  `upd_status` int(11) NOT NULL DEFAULT 1,
  `upd_profile_pic` varchar(255) DEFAULT NULL,
  `upd_created_date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_profile_details`
--

INSERT INTO `user_profile_details` (`upd_id`, `upd_name`, `upd_user_name`, `upd_email_id`, `upd_password`, `upd_role`, `upd_status`, `upd_profile_pic`, `upd_created_date`) VALUES
(1, 'John Doe', 'johndoe', 'john@example.com', '$2b$10$sE./LnQPYvJeigL5dv2j.ug5Js1WACrT27Ct/HzjMRO5mpiuzc3cS', 1, 1, NULL, '2025-08-09 06:04:29'),
(6, 'Sajin S Kumar', 'sajin', 'sajinskumar39@gmail.com', '$2b$10$ZELv84zmBNiNY72Kov8IKeglAX1yNhX.lD/IyzQGtK0Xq1XVcS9BK', 1, 1, NULL, '2025-08-09 17:20:53'),
(7, 'Sajin', 'Sajin1', 'sajinskumar139@gmail.com', '$2b$10$x93YgHK7C5fDyjkT0A4xvu41magDPISLZ7qDQDHRd5fJsPENCJP9W', 1, 1, NULL, '2025-08-09 17:47:37');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `user_post_comment`
--
ALTER TABLE `user_post_comment`
  ADD PRIMARY KEY (`upc_id`),
  ADD KEY `upc_post_id` (`upc_post_id`),
  ADD KEY `upc_user_id` (`upc_user_id`);

--
-- Indexes for table `user_post_likes`
--
ALTER TABLE `user_post_likes`
  ADD PRIMARY KEY (`upl_id`),
  ADD KEY `upl_user_id` (`upl_user_id`),
  ADD KEY `upd_post_id` (`upl_post_id`);

--
-- Indexes for table `user_post_page`
--
ALTER TABLE `user_post_page`
  ADD PRIMARY KEY (`upp_id`),
  ADD KEY `upp_user_id` (`upp_user_id`);

--
-- Indexes for table `user_profile_details`
--
ALTER TABLE `user_profile_details`
  ADD PRIMARY KEY (`upd_id`),
  ADD UNIQUE KEY `upd_user_name` (`upd_user_name`),
  ADD UNIQUE KEY `upd_email_id` (`upd_email_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `user_post_comment`
--
ALTER TABLE `user_post_comment`
  MODIFY `upc_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `user_post_likes`
--
ALTER TABLE `user_post_likes`
  MODIFY `upl_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `user_post_page`
--
ALTER TABLE `user_post_page`
  MODIFY `upp_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `user_profile_details`
--
ALTER TABLE `user_profile_details`
  MODIFY `upd_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `user_post_comment`
--
ALTER TABLE `user_post_comment`
  ADD CONSTRAINT `user_post_comment_ibfk_1` FOREIGN KEY (`upc_post_id`) REFERENCES `user_post_page` (`upp_id`),
  ADD CONSTRAINT `user_post_comment_ibfk_2` FOREIGN KEY (`upc_user_id`) REFERENCES `user_profile_details` (`upd_id`);

--
-- Constraints for table `user_post_likes`
--
ALTER TABLE `user_post_likes`
  ADD CONSTRAINT `user_post_likes_ibfk_1` FOREIGN KEY (`upl_user_id`) REFERENCES `user_profile_details` (`upd_id`),
  ADD CONSTRAINT `user_post_likes_ibfk_2` FOREIGN KEY (`upl_post_id`) REFERENCES `user_post_page` (`upp_id`);

--
-- Constraints for table `user_post_page`
--
ALTER TABLE `user_post_page`
  ADD CONSTRAINT `user_post_page_ibfk_1` FOREIGN KEY (`upp_user_id`) REFERENCES `user_profile_details` (`upd_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

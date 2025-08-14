CREATE DATABASE IF NOT EXISTS `pd_josephhernandez_macondo`;
USE `pd_josephhernandez_macondo`;

-- Customers table
CREATE TABLE IF NOT EXISTS `customers` (
  `customer_id` INT AUTO_INCREMENT PRIMARY KEY,
  `full_name` VARCHAR(255) NOT NULL,
  `identification_number` VARCHAR(20) UNIQUE NOT NULL,
  `address` TEXT NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `email` VARCHAR(255)
);

-- Invoices table
CREATE TABLE IF NOT EXISTS `invoices` (
  `invoice_id` INT AUTO_INCREMENT PRIMARY KEY,
  `customer_id` INT NOT NULL,
  `platform_name` ENUM('Nequi', 'Daviplata') NOT NULL,
  `invoice_number` VARCHAR(50) UNIQUE NOT NULL,
  `billing_period` VARCHAR(7) NOT NULL,
  `billed_amount` DECIMAL(12, 2) NOT NULL,
  `paid_amount` DECIMAL(12, 2) DEFAULT 0.00,
  FOREIGN KEY (`customer_id`) REFERENCES `customers`(`customer_id`)
);

-- Transactions table
CREATE TABLE IF NOT EXISTS `transactions` (
  `transaction_id` VARCHAR(20) PRIMARY KEY,
  `customer_id` INT NOT NULL,
  `invoice_id` INT NOT NULL,
  `transaction_type` VARCHAR(50) NOT NULL,
  `status` ENUM('Pending', 'Completed', 'Failed') NOT NULL,
  `transaction_date` DATETIME NOT NULL,
  `amount` DECIMAL(12, 2) NOT NULL,
  FOREIGN KEY (`customer_id`) REFERENCES `customers`(`customer_id`),
  FOREIGN KEY (`invoice_id`) REFERENCES `invoices`(`invoice_id`)
);
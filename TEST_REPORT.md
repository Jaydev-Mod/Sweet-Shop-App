# 🧪 Manual Test Report
**Project:** Sweet Shop MERN Application
**Date:** December 14, 2025
**Tester:** Jaydev Mod

## 📋 Summary
Since this project utilizes a manual testing strategy, this report documents the validation of core functionalities including Authentication, Product Management, and Order Processing. All tests were conducted in a local development environment (Chrome + Localhost).

---

## 1. 🔐 Authentication Module

| Test Case ID | Test Scenario | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| **AUTH-01** | Register with new email | User created, token received | User created, redirected to login | ✅ PASS |
| **AUTH-02** | Register with existing email | Error: "User already exists" | Error alert displayed | ✅ PASS |
| **AUTH-03** | Login with valid credentials | Redirect to Dashboard, receive Token | Redirected, Token in LocalStorage | ✅ PASS |
| **AUTH-04** | Login with invalid password | Error: "Invalid credentials" | Error alert displayed | ✅ PASS |
| **AUTH-05** | Password Visibility Toggle | Clicking eye icon reveals text | Input type switches to text | ✅ PASS |

---

## 2. 🛍️ Dashboard & Inventory Module

| Test Case ID | Test Scenario | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| **DASH-01** | Fetch Sweets on Load | All DB items display as cards | Cards displayed correctly | ✅ PASS |
| **DASH-02** | Filter by Price (Under ₹50) | Only cheap items visible | List filtered correctly | ✅ PASS |
| **DASH-03** | Search Functionality | Filter by name (case-insensitive) | Jalebi found when typing "jal" | ✅ PASS |
| **DASH-04** | Admin: Add Sweet | Image uploaded, Item saved to DB | Item appeared in Dashboard | ✅ PASS |
| **DASH-05** | Admin: Delete Sweet | Item removed from DB & UI | Item vanished immediately | ✅ PASS |

---

## 3. 🛒 Cart & Order Module

| Test Case ID | Test Scenario | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| **CART-01** | Add to Cart | Item appears in Cart page | Item added with Qty 1 | ✅ PASS |
| **CART-02** | Increase Quantity | Total price increases | Total calculated correctly | ✅ PASS |
| **CART-03** | Add Out-of-Stock Item | Button disabled | Button greyed out/disabled | ✅ PASS |
| **CART-04** | Checkout Process | Order saved, Cart cleared, Stock reduced | Order in History, Cart empty | ✅ PASS |

---

## 📝 Conclusion
All critical user paths (Happy Paths) are functioning as expected. The application handles basic error states (wrong passwords, out of stock) gracefully.
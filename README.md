# Drive Lah Project

Drive Lah is a car rental platform that allows users to **book a car** or **host their car for rent**. This project includes the **Subscription** and **Device** pages, developed using **React 19** and **SCSS**.

---

## Table of Contents

* [Setup Instructions](#setup-instructions)
* [Assumptions and Design Decisions](#assumptions-and-design-decisions)
* [Third-Party Libraries](#third-party-libraries)
* [Project Structure](#project-structure)

---

## Setup Instructions

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd drive-lah
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

   The app will run at [http://localhost:3000](http://localhost:3000).

4. **Build for production**

   ```bash
   npm run build
   ```

---

## Assumptions and Design Decisions

* Users can either **book a car** or **host a car** for rent.
* The **Subscription** page manages subscription plans and related details.
* The **Device** page manages connected devices (e.g., GPS) and related settings.
* **SCSS** is used for styling to allow nested styles, variables, and modular CSS.
* **React 19** was chosen for the latest features and improved performance.
* Components are designed to be **modular and reusable**, following a component-driven architecture.

---

## Third-Party Libraries

| Library                   | Purpose               | Rationale                                                      ---------------------------------------------------------------------------------- |
| **Redux / Redux Toolkit** | State management      | Provides a centralized state store and reduces boilerplate for managing app state. |
| **Sass (SCSS)**           | Styling               | Enables nested styles, variables, and modular SCSS structure for maintainable CSS. |
                           |


---

## Project Structure

```
src/
 ├─ assets/        # Images, fonts, and icons
 ├─ components/    # Reusable React components
 ├─ pages/         # Subscription and Device pages
 ├─ redux/         # Redux slices and store configuration
 ├─ styles/        # Global SCSS files
 └─ App.js
```

---

**Author:** Balavignesh A
**Date:** 27/11/2025

# HomeRun Product Listing & Cart Interaction Assignment

This project is a React-based implementation of a product listing page with dynamic "Add to Cart" functionality as per the assignment specification.

## Features

- **Product Grid:** Displays a grid of dummy cement products from a local JSON file.
- **Dynamic Cart Button:** Each product card features an "Add" button that transforms into a quantity controller.
- **Quantity Controls:** Users can increment/decrement quantity by 1 or in bulk (+5 / -5).
- **Real-time Cart Counter:** A cart icon in the header shows the total number of items in real-time.
- **State Management:** Uses React Hooks (`useState`, `useContext`) for clean, redux-free state management.
- **Error Handling:** Implements a maximum quantity limit (20) per item, disables buttons, and shows an error message when the limit is reached.

## Tech Stack

- **Frontend:** React.js
- **State Management:** React Context API & Hooks
- **Styling:** Basic CSS (`App.css`)

## How to Run Locally

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/MohitHereVats/MohitVerma-HomeRun-Assignment.git
    cd MohitVerma-HomeRun-Assignment
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm start
    ```

The application will be running at `http://localhost:3000`.

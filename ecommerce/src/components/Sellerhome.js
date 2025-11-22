import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaBoxOpen, FaShoppingCart, FaEnvelopeOpenText } from 'react-icons/fa';

const Sellerhome = () => {
  return (
    <>
      <style>
        {`
          body {
            margin: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #fbc2eb, #a6c1ee);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .user-card {
            background: white;
            border-radius: 25px;
            padding: 50px 30px;
            max-width: 400px;
            width: 100%;
            box-shadow: 0 15px 40px rgba(0,0,0,0.2);
            text-align: center;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }

          .user-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 25px 50px rgba(0,0,0,0.3);
          }

          .user-card h1 {
            font-size: 2.5rem;
            color: #ff6f61;
            margin-bottom: 20px;
          }

          .button {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            margin: 12px 0;
            padding: 15px 20px;
            border-radius: 15px;
            font-size: 1.1rem;
            font-weight: bold;
            color: white;
            text-decoration: none;
            transition: all 0.3s ease;
            cursor: pointer;
          }

          .button.profile { background-color: #ff6f61; }
          .button.profile:hover { background-color: #e55b50; }

          .button.viewproducts { background-color: #007bff; }
          .button.viewproducts:hover { background-color: #0056b3; }

          .button.vieworder { background-color: #28a745; }
          .button.vieworder:hover { background-color: #1e7b34; }

          .button.complaint { background-color: #dc3545; }
          .button.complaint:hover { background-color: #a71d2a; }

          .button svg { font-size: 1.2rem; }

          @media (max-width: 500px) {
            .user-card {
              padding: 40px 20px;
            }
            .button {
              font-size: 1rem;
              padding: 12px;
            }
          }
        `}
      </style>

      <div className="user-card">
        <h1>Welcome Seller</h1>

        <Link to="/viewseller" className="button profile">
          <FaUser /> View Profile
        </Link>

        <Link to="/addproduct" className="button viewproducts">
          <FaBoxOpen /> Add Products
        </Link>

        <Link to="/viewproduct" className="button vieworder">
          <FaShoppingCart /> View Products
        </Link>

        <Link to="/viwcom" className="button complaint">
          <FaEnvelopeOpenText /> View Complaint
        </Link>
      </div>
    </>
  );
};

export default Sellerhome;

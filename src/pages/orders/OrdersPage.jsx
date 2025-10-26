import axios from "axios";
import { useState, useEffect, Fragment } from "react";
import { Header } from "../../components/Header.jsx";
import "./OrdersPage.css";
import { OrdersGrid } from "./OrdersGrid.jsx";

export function OrdersPage({ cart }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const getOrderData = async () => {
      const response = await axios.get("/api/orders?expand=products");
      setOrders(response.data);
    };
    getOrderData();
  }, []);
  return (
    <>
      <title> Orders Page </title>
      <Header cart={cart} />
      <link
        rel="icon"
        type="image/svg+xml"
        href="../../../images/orders-favicon.png"
      />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>
        <OrdersGrid orders={orders} />
      </div>
    </>
  );
}

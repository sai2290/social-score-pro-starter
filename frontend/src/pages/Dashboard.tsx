 import { useEffect, useState } from "react";
 import api from "../api";

 export default function Dashboard() {
  const [user, setUser] = useState<{ email: string }| null>(null);
  useEffect(() => {
    api.get("/me")
      .then((res) => setUser(res.data))
      .catch(() => setUser(null));
  }, []);
  return (
    <div className="p-6">
      <h1 className="text-2xl">Dashboard</h1>
      {user ? (
        <p>Welcome, {user.email}</p>
      ) : (
        <p>Please login first</p>
      )}
    </div>
  );
 }
import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './styles.css';
import Users from './pages/Users';
import Popular from './pages/Popular';

const router = createBrowserRouter([
  { path: '/', element: <Users /> },
  { path: '/popular', element: <Popular /> }
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

import React, { lazy, Suspense, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import Header from './components/Header';
import Body from './components/Body';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router';
// import About from "./components/About";
import Contact from './components/Contact';
import Error from './components/Error';
import RestaurantMenu from './components/RestaurantMenu';
import ChipsInput from './components/assignments/ChipsInput';
import Shimmer from './components/Shimmer';
import NewUserContext from './utils/UserContext';
//Chunking
//Code splitting
//Dynamic Bundling
//Lazy loading
//on Demand Loading
//dynamic import
const Grocery = lazy(
  () =>
    new Promise((resolve) => {
      setTimeout(() => resolve(import('./components/Grocery')), 5000);
    })
);
const About = lazy(() => import('./components/About'));
// const Grocery = lazy(() => import("./components/Grocery"));
const AppLayout = () => {
  const [userName, setUserName] = useState('');
  //? Authentication
  useEffect(() => {
    setTimeout(() => {
      const data = {
        name: 'Abhijeet Kumar',
      };
      setUserName(data.name);
    }, 5000);
  }, []);

  return (
    <NewUserContext.Provider value={{ loggedInUser: userName, setUserName }}>
      <div className="app">
        <Header />
        <Outlet />
      </div>
    </NewUserContext.Provider>
  );
};

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { path: '/', element: <Body /> },
      { path: '/about', element: <About /> },
      { path: '/contact', element: <Contact /> },
      {
        path: 'grocery',
        element: (
          <Suspense fallback={<Shimmer />}>
            <Grocery />
          </Suspense>
        ),
      },
      { path: '/cart', element: <ChipsInput /> },
      {
        path: '/restaurants/:resId',
        element: <RestaurantMenu />,
      },
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<RouterProvider router={appRouter} />);

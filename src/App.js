import React, { lazy, Suspense, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import Header from './components/Header';
import Body from './components/Body';

import { createBrowserRouter, RouterProvider, Outlet } from 'react-router';
// import About from "./components/About";
import Contact from './components/Contact';
import Error from './components/Error';
import RestaurantMenu from './components/RestaurantMenu';
import Shimmer from './components/Shimmer';
import NewUserContext from './utils/UserContext';
import Cart from './components/Cart';
import { Provider } from 'react-redux';
import appStore from './utils/appStore';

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
        name: 'Abhijeet',
      };
      setUserName(data.name);
    });
  }, []);

  return (
    <Provider store={appStore}>
      <div className="app">
        <NewUserContext.Provider
          value={{ loggedInUser: userName, setUserName }}
        >
          <Header />
        </NewUserContext.Provider>
        <Outlet />
      </div>
    </Provider>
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
      { path: '/cart', element: <Cart /> },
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

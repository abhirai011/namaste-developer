import { useState, useContext } from 'react';
import { LOGO_URL } from '../utils/constants';
import { Link } from 'react-router';
import useOnlineStatus from '../utils/useOnlineStatus';
import NewUserContext from '../utils/UserContext';

const Header = () => {
  // let btnName = "Login";
  const [btnName, setBtnName] = useState('Login');
  const onlineStatus = useOnlineStatus();

  const { loggedInUser } = useContext(NewUserContext);
  console.log(loggedInUser);
  return (
    <div className="header">
      <div className="logo-container">
        <img className="logo" alt="logo" src={LOGO_URL} loading="lazy" />
      </div>
      <div className="nav-items">
        <ul>
          <li>Online Status:{onlineStatus ? '✅' : '🔴'}</li>
          <li>
            <Link to="/"> Home</Link>
          </li>
          <li>
            <Link to="about">About us</Link>
          </li>
          <li>
            <Link to="contact">Contact</Link>
          </li>
          <li>
            <Link to="grocery">Grocery</Link>
          </li>
          <li>
            <Link to="cart">Cart</Link>
          </li>
          <button
            className="login"
            onClick={() => {
              btnName === 'Login' ? setBtnName('Logout') : setBtnName('Login');
            }}
          >
            {btnName}
          </button>
          <li className="px-4 font-bold">{loggedInUser}</li>
        </ul>
      </div>
    </div>
  );
};
export default Header;

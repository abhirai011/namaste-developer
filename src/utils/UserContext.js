import { createContext } from 'react';

const NewUserContext = createContext({
  loggedInUser: 'Default User',
});
export default NewUserContext;

import User from './User';
import UserClass from './userClass';
import { Component } from 'react';
import NewUserContext from './../utils/UserContext';
class About extends Component {
  constructor(props) {
    super(props);

    console.log('parent constructor');
  }
  componentDidMount() {
    console.log('parent component did mount');
  }
  render() {
    console.log('parent Render');
    return (
      <div className="about-class">
        <div>
          LoggedIn User{' '}
          <NewUserContext.Consumer>
            {({ loggedInUser }) => (
              <h1 className="text-xl font-bold">{loggedInUser}</h1>
            )}
          </NewUserContext.Consumer>
        </div>
        <h1>About</h1>
        <h2>This is Namaste React Web series one</h2>
        {/* <User name={"Abhijeet Kumar"} location="Bangalore" /> */}
        <UserClass
          name={'Abhijeet kumar (class based)'}
          location={'dehradun classs'}
        />
      </div>
    );
  }
}

export default About;

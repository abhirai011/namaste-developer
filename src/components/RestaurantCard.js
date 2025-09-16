import { useContext } from 'react';
import { CDN_URL } from '../utils/constants';
import NewUserContext from '../utils/UserContext';

const RestaurantCard = (props) => {
  const { resData } = props;
  const { name, cuisines, avgRating, sla, costForTwo, cloudinaryImageId } =
    resData?.info;
  const { loggedInUser } = useContext(NewUserContext);
  return (
    <div className="res-card" style={{ backgroundColor: '#f0f0f0' }}>
      <img
        className="res-logo"
        src={CDN_URL + cloudinaryImageId}
        alt="res-logo"
      />
      <h3>{name}</h3>
      <h4>{cuisines.join(', ')}</h4>
      <h4>{avgRating} stars</h4>
      <h4>{sla.slaString}</h4>
      <h4>{costForTwo}</h4>
      <h4>User: {loggedInUser}</h4>
    </div>
  );
};
export default RestaurantCard;
export const withPromoteLabel = (RestaurantCard) => {
  return (props) => (
    <div>
      <label className="absolute bg-black text-white">Promoted</label>
      <RestaurantCard {...props} />
    </div>
  );
};

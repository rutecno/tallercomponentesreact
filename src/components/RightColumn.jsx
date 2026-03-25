import UpcomingEvents from './UpcomingEvents';
import FriendRequest from './FriendRequest';
import Ads from './Ads';

export default function RightColumn() {
  return (
    <div className="w3-col m2">
      <UpcomingEvents />
      <br />
      <FriendRequest />
      <br />
      <Ads />
    </div>
  );
}

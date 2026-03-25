import UserProfile from './UserProfile';
import Accordion from './Accordion';
import Interests from './Interests';
import AlertBox from './AlertBox';

export default function LeftColumn() {
  return (
    <div className="w3-col m3">
      <UserProfile />
      <br />
      <Accordion />
      <br />
      <Interests />
      <br />
      <AlertBox />
    </div>
  );
}

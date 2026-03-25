import { useState } from 'react';

export default function FriendRequest() {
  const [request, setRequest] = useState({
    name: 'Jane Doe',
    avatar: 'https://www.w3schools.com/w3images/avatar6.png',
  });

  const [isPending, setIsPending] = useState(false);

  const handleAccept = () => {
    setIsPending(true);
    console.log('Friend request accepted:', request.name);
    setTimeout(() => setIsPending(false), 1000);
  };

  const handleDecline = () => {
    setIsPending(true);
    console.log('Friend request declined:', request.name);
    setTimeout(() => setIsPending(false), 1000);
  };

  return (
    <div className="w3-card w3-round w3-white w3-center">
      <div className="w3-container">
        <p>Friend Request</p>
        <img src={request.avatar} alt="Avatar" style={{ width: '50%' }} />
        <br />
        <span>{request.name}</span>
        <div className="w3-row w3-opacity">
          <div className="w3-half">
            <button
              className="w3-button w3-block w3-green w3-section"
              title="Accept"
              onClick={handleAccept}
              disabled={isPending}
            >
              <i className="fa fa-check"></i>
            </button>
          </div>
          <div className="w3-half">
            <button
              className="w3-button w3-block w3-red w3-section"
              title="Decline"
              onClick={handleDecline}
              disabled={isPending}
            >
              <i className="fa fa-remove"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

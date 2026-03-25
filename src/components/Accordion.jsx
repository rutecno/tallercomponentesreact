import { useState } from 'react';

export default function Accordion() {
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const accordionItems = [
    {
      id: 'groups',
      title: 'My Groups',
      icon: 'fa-circle-o-notch',
      content: <p>Some text..</p>,
    },
    {
      id: 'events',
      title: 'My Events',
      icon: 'fa-calendar-check-o',
      content: <p>Some other text..</p>,
    },
    {
      id: 'photos',
      title: 'My Photos',
      icon: 'fa-users',
      content: (
        <div className="w3-row-padding">
          <br />
          <div className="w3-half">
            <img src="https://www.w3schools.com/w3images/lights.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Photo" />
          </div>
          <div className="w3-half">
            <img src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Photo" />
          </div>
          <div className="w3-half">
            <img src="https://www.w3schools.com/w3images/mountains.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Photo" />
          </div>
          <div className="w3-half">
            <img src="https://www.w3schools.com/w3images/forest.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Photo" />
          </div>
          <div className="w3-half">
            <img src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Photo" />
          </div>
          <div className="w3-half">
            <img src="https://www.w3schools.com/w3images/snow.jpg" style={{ width: '100%' }} className="w3-margin-bottom" alt="Photo" />
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="w3-card w3-round">
      <div className="w3-white">
        {accordionItems.map((item) => (
          <div key={item.id}>
            <button
              onClick={() => toggleAccordion(item.id)}
              className={`w3-button w3-block w3-left-align w3-theme-l1 ${
                openAccordion === item.id ? 'w3-theme-d1' : ''
              }`}
            >
              <i className={`fa ${item.icon} fa-fw w3-margin-right`}></i> {item.title}
            </button>
            {openAccordion === item.id && <div className="w3-container">{item.content}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

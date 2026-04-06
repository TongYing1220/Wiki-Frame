import React from 'react';

const TeamCard = ({ member }) => {
  return (
    <div className="team-card">
      <img src={member.photo} alt={member.name} />
      <h3>{member.name}</h3>
      <p>{member.role}</p>
    </div>
  );
};

export default TeamCard;
import React from 'react';
import '../styles/UserList.css';

const UserList = ({ users, onSelectUser, selectedUser }) => {
  return (
    <div className="user-list-container">
      <div className="user-list-header">
        <h2>Contacts</h2>
      </div>
      <div className="user-list">
        {users.length === 0 ? (
          <div className="no-users">No users available</div>
        ) : (
          users.map(user => (
            <div
              key={user.id}
              className={`user-item ${selectedUser?.id === user.id ? 'selected' : ''} ${user.self ? 'self' : ''}`}
              onClick={() => !user.self && onSelectUser(user)}
            >
              <div className="user-item-info">
                <h4>
                  {user.username}
                  {user.self ? ' (You)' : ''}
                </h4>
                <p>{user.email}</p>
              </div>
              <div className={`user-status ${user.isOnline ? 'online' : 'offline'}`}></div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UserList;

const onlineUsers = {};

const addUser = (userId, socketId) => {
  onlineUsers[userId] = socketId;
};

const removeUser = (socketId) => {
  for (let userId in onlineUsers) {
    if (onlineUsers[userId] === socketId) {
      delete onlineUsers[userId];
    }
  }
};

const getUserSocket = (userId) => {
  return onlineUsers[userId];
};

module.exports = {
  addUser,
  removeUser,
  getUserSocket,
};
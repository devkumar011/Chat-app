import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Components (make sure file paths are correct)
import Login from './pages/Login/Login';
import ProfileUpdate from './pages/ProfileUpdate/ProfileUpdate';
import Chat from './pages/Chat/Chat';

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/profile" element={<ProfileUpdate />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/update" element={<ProfileUpdate />} />
      </Routes>
    </>
  );
};

export default App;

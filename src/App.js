import { useState } from 'react';
import './App.css';
import Header from './components/header/index'

function App() {
  //Auth 
  const [user, setUser] = useState({
    displayName : "Vikram Singh",
    email : "vikram@gmail.com",
    emailVerified : true,
    phoneNumber : null,
    photoURL : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbTbip_PDIZ6Z7xwDjUxCU8TS-_Wrspg9fGw&s"
  })

  return (
    <div className="App">
      {/* {Header} */}
      <Header userPhoto = {user.photoURL}/>
      {/*
      auth = logged in 
      header
      sidebar
      fileview :- main area , file cards and file list
      sideicons
      */}
      {/*
      not logged in so login first
      */}
    </div>
  );
}

export default App;

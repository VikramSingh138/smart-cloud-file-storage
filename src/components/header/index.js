import React from 'react'
import GDrivelogo from '../../media/gdrive_icon.png'
import SearchIcon from '@mui/icons-material/Search';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AppsIcon from '@mui/icons-material/Apps';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import SettingsIcon from '@mui/icons-material/Settings';
import '../../styles/Header.css'

const index = ({userPhoto}) => {
  return (
    <div className='header'>
      <div className="header_logo">
        <img src={GDrivelogo} alt="logo" />
        <span>Drive</span>
      </div>
      <div className="header_searchContainer">
        <div className="header_searchbar">
            <SearchIcon/>
            <input type="text" placeholder="Search" />
            <ExpandMoreIcon/>
        </div>
      </div>
      <div className="header_icons">
        <span>
            <HelpOutlineIcon/>
            <SettingsIcon/>
        </span>
        <AppsIcon/>
        <img src={userPhoto} alt="User Photo" />
      </div>
    </div>
  )
}

export default index

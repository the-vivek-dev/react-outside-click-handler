import React, { useState } from 'react'
import EmojiPicker from "emoji-picker-react";
import { OutsideClickWrapper } from './components/OutsideClickWrapper.jsx';
import Style from './App.module.css';


export const App = () => {
    const [showPicker, setShowPicker] = useState(false);


  return (
    <div style={{display:'flex', justifyContent:'center'}}>
        <button onClick={() => setShowPicker((prev) => !prev)}>Open Emoji Dialog</button>

         {
          showPicker && (
             <div className={Style.main}>
                  <OutsideClickWrapper onOutsideClick={() => setShowPicker(false)}>
                <EmojiPicker />
              </OutsideClickWrapper>
             </div>
          )
         }
    </div>
  )
}

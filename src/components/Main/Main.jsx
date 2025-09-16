import React from 'react'
import './Main.css'
import { assets } from '../../assets/assets/assets'

const Main = () => {
  return (
    <div className='main'>
        <div className="nav">
            <p>NeuroSpark</p>
            <img src={assets.user_icon}alt="" />
        </div>

        <div className="main-container">
            <div className="greet">
                <p><span>Hello,Spark.</span></p>
                <p>How can I help you today?</p>
            </div>
            <div className="cards">
                <div className="card">
                    <p>Give me a random "Did you know"? Facts!!</p>
                    <img src={assets.compass_icon} alt="" />
                </div>

                <div className="card">
                    <p>Can you summarize the key points for me?</p>
                    <img src={assets.bulb_icon} alt="" />
                </div>

                <div className="card">
                    <p>What are the top tourist place to visit?</p>
                    <img src={assets.message_icon} alt="" />
                </div>

                <div className="card">
                    <p>Suggest some motivational quotes!!!</p>
                    <img src={assets.code_icon} alt="" />
                </div>
            </div>

            <div className="main-bottom">
                <div className="search-box">
                    <input type ="text" placeholder="Enter your prompt here..."/>

                    <div>
                        <img src={assets.gallery_icon} alt="" />
                        <img src={assets.mic_icon} alt="" />
                        <img src="{assets.send_icon}" alt="" />
                    </div>
                </div>
                <div>
                    <p className='bottom-info'>
                        NeuroSpark may display inacurate info, including about people, so double-check its responses.Your privacy and Neuro Spark App. </p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Main
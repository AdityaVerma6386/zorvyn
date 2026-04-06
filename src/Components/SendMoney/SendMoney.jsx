import React from 'react'
import "./SendMoney.css";
import { Plus } from 'lucide-react';


const SendMoney = () => {
    return (
        <div className='send-money'>
            <h2 className='title'>Send Money</h2>
            <div className="row balance">
                <div>
                    <h1>&#8377;75,000</h1>
                    <p>
                        <span className='success'>+2.00%</span>(&#8377;1410)
                    </p>
                </div>
                <button className='add-fund-btn'>
                    <img src="./src/assets/mastercard.png" className='icon' alt="cardimg" />
                    Add fund
                </button>
            </div>
            <div className="amount">
                <div className="row user">
                    <div className="profile">
                        <img src="./src/assets/Ellipse259.png" alt="" />
                    </div>
                    <p className='muted'>Enter the amount</p>
                </div>
                <div className="row price-input">
                    <p className="currency">&#8377;</p>
                    <input type="text" placeholder='0.000' />
                    <div className="row">
                        <div className="profile">
                            <img src="./src/assets/indianFlag.png" alt="indiaFlag" />
                        </div>
                        <div className="profile">
                            <img src="./src/assets/us-flag.png" alt="americaFlag" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="row receiver">
                <div className="profile">
                    <img src="./src/assets/receiver.jpg" alt="" />
                </div>
                <h3 className="name">Jimmy</h3>
                <div className="rounded-icon-btn">
                    <Plus></Plus>
                </div>
            </div>
            <button className='btn btn-primary send-money-btn'>Send Money</button>
        </div>
    )
}

export default SendMoney;

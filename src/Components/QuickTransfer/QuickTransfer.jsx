import React from 'react'
import "./QuickTransfer.css";
import { Group, HandCoins, ScrollText, Send } from 'lucide-react';

const QuickTransfer = () => {
    return (
        <div className='quick-transfer'>
            <h2 className='title'>Quick Transfer</h2>
            <div className="row available-balance">
                <p className="muted">Balance</p>
                <h1>&#8377;75,000</h1>
            </div>
            <div className="transfer-input">
                <p className="muted">Enter amount</p>
                <div className="row">
                    <p className="currency">&#8377;</p>
                    <input type="text" placeholder='0.00' />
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
            <div className="row action-buttons">
                <div className="item">
                    <div className="rounded-icon-btn">
                        <Send></Send>
                    </div>
                    <p className="muted">Send</p>
                </div>

                <div className="item">
                    <div className="rounded-icon-btn">
                        <HandCoins></HandCoins>
                    </div>
                    <p className="muted">Receive</p>
                </div>

                <div className="item">
                    <div className="rounded-icon-btn">
                        <ScrollText></ScrollText>
                    </div>
                    <p className="muted">Invoice</p>
                </div>

                <div className="item">
                    <div className="rounded-icon-btn">
                        <Group></Group>
                    </div>
                    <p className="muted">More</p>
                </div>
            </div>
        </div>
    )
}

export default QuickTransfer;

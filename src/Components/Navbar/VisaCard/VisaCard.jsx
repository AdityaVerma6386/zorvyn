import React from 'react';
import "./VisaCard.css";

const VisaCard = () => {
  return (
    <div className='visa-card'>
      <div className='visa-card-inner'>
        <div className="front">
          <img src="./src/assets/worldMap.jpg" alt="card-img" className='map-img' />
          <div className="row">
            <img src="./src/assets/chip.png" alt="chip" className='icon' />
            <img src="./src/assets/visa.png" alt="visa" className='icon' />

          </div>
          <div className="row card-no">
            <p>1234</p>
            <p>5678</p>
            <p>3452</p>
            <p>9980</p>
          </div>
          <div className="row card-holder">
            <p>CARD HOLDER</p>
            <p>VALID TILL</p>
          </div>
          <div className="row name">
            <p>ADITYA VERMA</p>
            <p>12/30</p>
          </div>
        </div>
        <div className="back">
          <img src="./src/assets/worldMap.jpg" alt="" className='map-img' />
          <div className="bar"></div>
          <div className="row card-cvv">
            <div>
              <img src="./src/assets/partern.jpg" alt="" />
            </div>
            <p>567</p>
          </div>
          <div className="row card-text">
            <p>
              Nowpay's virtual card enables secure,
              instant payment,giving you access to
              funds and seamless financial management.
            </p>
          </div>
          <div className="row signature">
            <p>CUSTOMER SIGNATURE</p>
            <img src="./src/assets/visa.png" className='icon' alt="visa" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default VisaCard;

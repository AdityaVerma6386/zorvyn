import React from 'react';
import "./StaticsGrid.css";
import { CircleDollarSign,  Flag, GitBranchPlus, Pencil, Search, Star } from 'lucide-react';

const StaticsGrid = () => {
    return (
        <div className='statistic-grid'>
            <div className="statistics">
                <h2 className="title">Statistics</h2>
                <div className="boxes">
                    <div className="box">
                        <div className="rounded-icon-btn">
                            <GitBranchPlus className="icon danger"></GitBranchPlus>
                        </div>
                        <div>
                            <h4>357k</h4>
                            <p className="muted">User Trust</p>
                        </div>
                    </div>
                    <div className="box">
                        <div className="rounded-icon-btn">
                            <Flag className="icon primary"></Flag>
                        </div>
                        <div>
                            <h4>20 Countries</h4>
                            <p className="muted">Global Reach</p>
                        </div>

                    </div>
                    <div className="box">
                        <div className="rounded-icon-btn">
                            <CircleDollarSign className="icon danger"></CircleDollarSign>
                        </div>
                        <div>
                            <h4>&#8377;1.3m</h4>
                            <p className="muted">Transactions</p>
                        </div>
                    </div>

                    <div className="box">
                        <div className="rounded-icon-btn">
                            <Star className="icon danger"></Star>
                        </div>
                        <div>
                            <h4>3k</h4>
                            <p className="muted">Reviews</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="contact-history">
                <div className="row contact-history-header">
                    <h2 className="title">Contact History</h2>
                    <div className="row">
                        <div className="rounded-icon-btn">
                            <Pencil className='icon'></Pencil>
                        </div>
                        <div className="rounded-icon-btn">
                            <Search className='icon'></Search>
                        </div>
                    </div>
                      </div>
                    <p className="muted">25 new contact added</p>
                    <div className="profile-container">
                        <div className="row user">
                            <div className="profile">
                                <img src="./src/assets/user1.jpg" alt="" />
                            </div>
                            <div>
                                <h3>Chandani Pandey</h3>
                                <p className="muted">&#8377;2500</p>
                            </div>
                        </div>

                        <div className="row user">
                            <div className="profile">
                                <img src="./src/assets/user2.jpg" alt="" />
                            </div>
                            <div>
                                <h3>Harshit Verma</h3>
                                <p className="muted">&#8377;3500</p>
                            </div>
                        </div>

                        <div className="row user">
                            <div className="profile">
                                <img src="./src/assets/user3.jpg" alt="" />
                            </div>
                            <div>
                                <h3>Virat Yadav</h3>
                                <p className="muted">&#8377;2000</p>
                            </div>
                        </div>

                        <div className="row user">
                            <div className="profile">
                                <img src="./src/assets/Ellipse257.png" alt="" />
                            </div>
                            <div>
                                <h3>Kartik Pandey</h3>
                                <p className="muted">&#8377;2600</p>
                            </div>
                        </div>

                    </div>
                </div>
          
        </div>
    )
}

export default StaticsGrid;

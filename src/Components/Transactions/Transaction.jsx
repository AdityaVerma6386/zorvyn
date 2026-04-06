import React from 'react';
import "./Transaction.css";

const Transaction = () => {
    const shortenTextFormatter = (text, maxLength) => text.length > maxLength ? "..." + text.slice(-maxLength) : text;
    const transactions = [
        {
            status: 1,
            name: "Chand Pandey",
            image: "./src/assets/Ellipse259.png",
            email: "cp@gmail.com",
            date: new Date().toLocaleDateString(),
            amount: "2500",

        },
        {
            status: 2,
            name: "Harshu Verma",
            image: "./src/assets/paystack.png",
            email: "hv@gmail.com",
            date: new Date().toLocaleDateString(),
            amount: "3500",
        },
        {
            status: 1,
            name: "Vartika Yadav",
            image: "./src/assets/paypal.png",
            email: "vy@gmail.com",
            date: new Date().toLocaleDateString(),
            amount: "2000",
        },
        {
            status: 0,
            name: "Krish Pandya",
            image: "./src/assets/flutterwave.jpg",
            email: "kp@gmail.com",
            date: new Date().toLocaleDateString(),
            amount: "2600",
        },


    ]
    return (
        <div className='transactions'>
            <h2 className="title">Recent Transactions</h2>
            <table>
                <tbody>
                    {transactions.map((data, index) => {
                        let status = data.status == 1 ? "Success" : data.status == 0 ? "Failed" : "Processing";
                        return (
                            <tr key={index}>
                                <td className='minimize'>
                                    <div className='profile'>
                                        <img src={data.image} alt="image" />
                                    </div>
                                </td>
                                <td title={data.name}>{data.name}</td>
                                <td className='minimize'>{data.date}</td>
                                <td title={data.email}>{shortenTextFormatter(data.email, 11)}</td>
                                <td title={data.amount}>{data.amount}</td>
                                <td>
                                    <div className="status">{status}</div>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default Transaction;

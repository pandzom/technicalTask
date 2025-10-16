import { useEffect, useState } from "react";
import axios from "axios";
import { FaShoppingCart, FaSpinner } from 'react-icons/fa';

import EmailItem from "../components/emailItem";
import ChipItem from "../components/chipItem";
import EmailForm from "../components/emailForm";

export default function Home() {
    const [form, setForm] = useState({ email: "" });
    const [emails, setEmails] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");
    const [isEmailValid, setIsEmailValid] = useState(false);
    const [isMoreThanThree, setIsMoreThanThree] = useState(false);
    const [fetchEmails, setFetchEmails] = useState([]);
    const [isDomainValid, setIsDomainValid] = useState(true);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            const email = form.email.trim();
            if (email) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.com$/;
                setIsEmailValid(emailRegex.test(email));
            }
        }, 300);
        return () => clearTimeout(timer);
    }, [form.email]);

    useEffect(() => {
        if (emails.length > 2) {
            setIsMoreThanThree(true);
        } else {
            setIsMoreThanThree(false);
        }
    }, [form.email, emails]);

    const handleAddEmail = () => {
        const normalizedEmail = form.email.trim().toLowerCase();
        if (isEmailValid && normalizedEmail !== "") {
            setEmails((prev) => [...prev, normalizedEmail]);
            setForm({ email: "" });
            setIsEmailValid(false);
        }
    };

    const getEmails = async () => {
        axios.get("http://localhost:5000/api/mails")
            .then(res => setFetchEmails(res.data))
            .catch(err => console.error(err));
    };

    const sortedEmails = [...fetchEmails].sort((a, b) => b.repeats - a.repeats);
    const rankedEmails = sortedEmails.map((item, index) => ({
        ...item,
        number: index + 1
    }));
    const tenEmails = rankedEmails.slice(0, 10);

    const sendEmails = async () => {
        setLoading(true);
        setErrorMessage("");
        try {
            const res = await axios.post("http://localhost:5000/api/mails", { emails });
            getEmails();
            setEmails([]);
        } catch (err) {
            console.error(err);
            if (err.response && err.response.data && err.response.data.error) {
                setErrorMessage(err.response.data.error);
                setIsDomainValid(false);
            } else {
                setErrorMessage("Something went wrong. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ marginLeft: '25%', marginRight: '25%', marginTop: '5%', marginBottom: '5%' }}>
            <h2>Add Emails to Databasee</h2>
            <div style={{ display: 'flex', flexDirection: 'row', gap: '15px' }}>
                <input
                    placeholder="Email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    onKeyDown={e => {
                        if (e.key === 'Enter' && isEmailValid) {
                            handleAddEmail();
                        }
                    }}
                    style={{
                        padding: '8px',
                        width: '60%',
                        borderRadius: '4px',
                        border: '1px solid #DDDEDE',
                        outline: 'none',
                        backgroundColor: 'white',
                        color: 'black',
                        boxShadow: 'none',
                        appearance: 'none',
                    }}
                />
                <button
                    style={{
                        padding: '8px',
                        width: '18%',
                        cursor: !isEmailValid ? "not-allowed" : "pointer",
                        borderRadius: '4px',
                        border: '1px solid #DDDEDE',
                        backgroundColor: '#DDDEDE',
                        fontWeight: 'bold',
                        fontSize: '14'
                    }}
                    onClick={handleAddEmail}
                    disabled={!isEmailValid}
                >
                    Add Email  →
                </button>
            </div>
            {form.email && !isEmailValid && (
                <span style={{ color: 'red' }}>Email format is not valid!</span>
            )}
            {emails.length > 0 && (
                <div
                    style={{
                        paddingTop: '20px',
                        display: 'flex',
                        gap: '6px',
                        overflowX: 'auto',
                        maxWidth: '100%',
                        whiteSpace: 'nowrap',
                    }}
                >
                    {emails.map((email, index) => (
                        <ChipItem
                            key={index}
                            email={email}
                            onDelete={(emailToDelete) => {
                                setEmails(prev => prev.filter(e => e !== emailToDelete));
                            }}
                        />
                    ))}
                </div>
            )}
            <div style={{ marginTop: '20px' }}>
                <button
                    onClick={sendEmails}
                    disabled={!isMoreThanThree || loading}
                    style={{
                        padding: "10px",
                        width: "20%",
                        backgroundColor: "gray",
                        color: "white",
                        border: "none",
                        cursor: !isMoreThanThree || loading ? "not-allowed" : "pointer",
                        borderRadius: "4px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "5px",
                    }}
                    title={!isMoreThanThree ? "Enter more than 2 emails" : ""}
                >
                    {loading ? (
                        <FaSpinner
                            size={16}
                            color="white"
                            style={{ animation: "spin 1s linear infinite" }}
                        />
                    ) : (
                        <FaShoppingCart size={16} color="white" />
                    )}
                    {loading ? "Sending..." : "Send Emails"}
                    <style>
                        {`
                            @keyframes spin {
                                0% { transform: rotate(0deg); }
                                100% { transform: rotate(360deg); }
                            }
                        `}
                    </style>
                </button>

            </div>
            {!isDomainValid && <p style={{ color: "red" }}>{errorMessage}</p>}
            {tenEmails.length > 0 && (
                <div style={{ marginTop: '60px' }}>
                    <h2>Most Freuently Send Emails</h2>
                    <div style={{ marginTop: '20px' }}>
                        <EmailForm />
                        {tenEmails.map((email, index) => (
                            <EmailItem key={index} email={email} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
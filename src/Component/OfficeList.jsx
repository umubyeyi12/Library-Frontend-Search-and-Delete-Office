import { useState, useEffect } from 'react';
import axios from 'axios';

function OfficeList() {
    const [offices, setOffices] = useState([]);
    const [searchOffice, setSearchOffice] = useState("");

    async function getAllOffices() {
        try {
            const response = await axios.get("http://localhost:8082/api/office/all");
            if (Array.isArray(response.data)) {
                setOffices(response.data);
            } else {
                setOffices([]);
            }
        } catch (error) {
            console.error("Error loading offices:", error);
            setOffices([]);
        }
    }

    useEffect(() => {
        getAllOffices();
    }, []);

    async function handleRowDelete(numberToDelete) {
        if (!window.confirm("Are you sure you want to delete this office?")) return;
        
        try {
            const response = await axios.delete(`http://localhost:8082/api/office/delete/${numberToDelete}`);
            if (response.status === 200) {
                alert("office deleted successfully");
                getAllOffices(); 
            }
        } catch (error) {
            if (error.response && error.response.data) {
                alert(error.response.data);
            } else {
                alert("this is error: " + error);
            }
        }
    }

    const filteredOffices = Array.isArray(offices) ? offices.filter((office) => {
        const searchLower = searchOffice.toLowerCase();
        const nameMatch = office.officeName?.toLowerCase().includes(searchLower);
        const numberMatch = office.officeNumber?.toString().includes(searchOffice);
        return nameMatch || numberMatch;
    }) : [];

    return (
        <div>
            <h1>ALL OFFICES</h1>
            
            <label>Search Offices: </label>
            <input 
                type="text" 
                placeholder="Search by name or number" 
                value={searchOffice} 
                onChange={e => setSearchOffice(e.target.value)} 
            /><br/><br/>
            
            <table border="1" cellPadding="10" style={{ margin: '0 auto', borderCollapse: 'collapse', width: '60%' }}>
                <thead>
                    <tr style={{ backgroundColor: '#f2f2f2' }}>
                        <th>Office Number</th>
                        <th>Office Name</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredOffices.length > 0 ? (
                        filteredOffices.map((office) => (
                            <tr key={office.id}>
                                <td>{office.officeNumber}</td>
                                <td>{office.officeName}</td>
                                <td style={{ textAlign: 'center' }}>
                                    <button 
                                        onClick={() => handleRowDelete(office.officeNumber)}
                                        style={{ backgroundColor: 'red', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="3" style={{ textAlign: 'center' }}>No offices found.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default OfficeList;
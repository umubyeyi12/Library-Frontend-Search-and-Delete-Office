import { useState } from 'react';
import LibraryButton from './LibraryButton';
import axios from 'axios';
import LibraryHeader from './LibraryHeader';

function Office() {
    const [officeName, setOfficeName] = useState("");
    const [officeNmbr, setOfficeNmbr] = useState("");
    const [deleteOfficeNmbr, setDeleteOfficeNmbr] = useState("");

    async function SaveOffice() {
        try {
            const response = await axios.post("http://localhost:8082/api/office/save", {
                officeName: officeName,
                officeNumber: officeNmbr
            });
            
            if (response.status === 200) {
                alert("office saved successfully");
                setOfficeName(""); 
                setOfficeNmbr("");
            } else {
                alert("office is not saved");
            }
        } catch (error) {
            alert("this is error: " + error);
        }
    }

    async function DeleteOffice() {
        if (!deleteOfficeNmbr) {
            alert("Please enter an office number");
            return;
        }
        try {
            const response = await axios.delete(`http://localhost:8082/api/office/delete/${deleteOfficeNmbr}`);
            if (response.status === 200) {
                alert("office deleted successfully");
                setDeleteOfficeNmbr("");
            }
        } catch (error) {
            if (error.response && error.response.data) {
                alert(error.response.data);
            } else {
                alert("this is error: " + error);
            }
        }
    }

    return (
        <div>
            <LibraryHeader/>
            <h1>SAVE OFFICE</h1>
            <label>Office Name:</label>
            <input type='text' value={officeName} onChange={e => setOfficeName(e.target.value)} /><br/>
            <label>Office Number:</label>
            <input type='text' value={officeNmbr} onChange={e => setOfficeNmbr(e.target.value)} /><br/>
            <LibraryButton buttonAction={SaveOffice} buttonLabel="SAVE"/>
            
            
            
            <h1>DELETE OFFICE</h1>
            <label>Office Number:</label>
            <input type="text" placeholder='office Number' value={deleteOfficeNmbr} onChange={e => setDeleteOfficeNmbr(e.target.value)} /><br/>
            <LibraryButton buttonAction={DeleteOffice} buttonLabel="DELETE"/>
        </div>
    );
}

export default Office;
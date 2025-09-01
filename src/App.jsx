import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import PostUser from "./PostUser";
import GetUser from "./GetUser";
import PatchUser from "./PatchUser";
import PutUser from "./PutUser";
import DeleteUser from "./DeleteUser";

const App = () => (
  <Routes>
    <Route path="/post" element={<PostUser />} />
    <Route path="/get" element={<GetUser />} />
    <Route path="/patch" element={<PatchUser />} />
    <Route path="/put" element={<PutUser />} />
    <Route path="/delete" element={<DeleteUser />} />
    <Route path="*" element={<Navigate to="/post" replace />} />
  </Routes>
);

export default App;

const postUserForm = document.getElementById('postUserForm'); 
if (postUserForm) {
    postUserForm.addEventListener('submit', async function(e) {
        e.preventDefault();
    
    const userName = document.getElementById('username').value;
    const userPassword = document.getElementById('password').value;
    
    await postUser(userName, userPassword);
    });
}

const getUserForm = document.getElementById('getUserForm');
if (getUserForm) {
    getUserForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        const code = document.getElementById('userCode').value;
        await getUser(code);
    });
}

const getAllUsersBtn = document.getElementById('getAllUsersBtn');
if (getAllUsersBtn) {
    getAllUsersBtn.addEventListener('click', async function() {
        await getAllUsers();
    });
}

const patchUserForm = document.getElementById('patchUserForm');
if (patchUserForm) {
    patchUserForm.addEventListener('submit', async function(e) {       
        e.preventDefault();
        const _id = document.getElementById('updateUserID').value;
        const newUsername = document.getElementById('newUsername').value;
        const newPassword = document.getElementById('newPassword').value;
        await patchUser(_id, newUsername, newPassword);
    });
}

const putUserForm = document.getElementById('putUserForm'); 
if (putUserForm) {
    putUserForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        const _id = document.getElementById('putUserID').value;
        const newUsername = document.getElementById('putNewUsername').value;
        const newPassword = document.getElementById('putNewPassword').value;
        await putUser(_id, newUsername, newPassword);
    });
}

const deleteUserForm = document.getElementById('deleteUserForm');
if (deleteUserForm) {
    deleteUserForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        const _id = document.getElementById('deleteUserID').value;
        await deleteUser(_id);
    });
}
async function deleteUser(_id) {
    try {
        const res = await fetch(`https://fordemo-ot4j.onrender.com/users/${_id}`, {                
            method: "DELETE"
        });
        const data = await res.json();          
        console.log(data);
        const resultDiv = document.getElementById('result');
        if (resultDiv && data.message) {
            resultDiv.textContent = `Message: ${data.message}`;
        } else if (resultDiv) {
            resultDiv.textContent = `User Deleted!`;
        }
        return data;
    } catch (err) {
        const resultDiv = document.getElementById('result');
        if (resultDiv) {
            resultDiv.textContent = "Error: " + err;
        }
    }
}

async function postUser(userName, password) {
    try {
        const res = await fetch("https://fordemo-ot4j.onrender.com/users/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username: userName, password })
        });
        const data = await res.json();
        console.log(data);
        const resultDiv = document.getElementById('result');
        if (resultDiv && data.message) {
            resultDiv.textContent = `Answer: ${data.message}`;
        } else if (resultDiv) {
            resultDiv.textContent = `User Created!`;
        }
        return data;
    } catch (err) {
        const resultDiv = document.getElementById('result');
        if (resultDiv) {
            resultDiv.textContent = "Error: " + err;
        }
    }
}

async function getUser(code) {
    try {
        const res = await fetch(`https://fordemo-ot4j.onrender.com/users/${code}`);
        const data = await res.json();
        console.log(data);
        const resultDiv = document.getElementById('result');
        if (resultDiv && data.message && data.id) {
            resultDiv.textContent = `Message: ${data.message}\nID: ${data.id}`;
        } else if (resultDiv && data.message) {
            resultDiv.textContent = `Message: ${data.message}`;
        } else if (resultDiv) {
            resultDiv.textContent = `User Fetched!`;
        }
        return data;

    } catch (err) {
        const resultDiv = document.getElementById('result');
        if (resultDiv) {
            resultDiv.textContent = "Error: " + err;
        }
    }
}

async function getAllUsers() {
    try {
        const res = await fetch("https://fordemo-ot4j.onrender.com/users");
        const data = await res.json();
        console.log(data); 
        const resultDiv = document.getElementById('result');
        if (resultDiv) {
            resultDiv.textContent = JSON.stringify(data, null, 2);
        }
        return data;
    } catch (err) {
        const resultDiv = document.getElementById('result');
        if (resultDiv) {
            resultDiv.textContent = "Error: " + err;
        }
    }
}

async function putUser(_id, newUsername, newPassword) {
    try {
        const res = await fetch(`https://fordemo-ot4j.onrender.com/users/${_id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"                  
            },
            body: JSON.stringify({ username: newUsername, password: newPassword })
        }); 
        const data = await res.json();
        console.log(data);
        return data;
    } catch (err) {
        document.getElementById('result').textContent = "Error: " + err;
    }       
}

async function patchUser(_id, newUsername, newPassword) {
    try {
        const res = await fetch(`https://fordemo-ot4j.onrender.com/users/${_id}`, {        
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"  
            },
            body: JSON.stringify({ username: newUsername, password: newPassword })
        });

        const data = await res.json();
        console.log(data);
        const resultDiv = document.getElementById('result');
        if (resultDiv) {
            if (data.message) {
                resultDiv.textContent = `User Updated!\nMessage: ${data.message}`;
            } else {
                resultDiv.textContent = `User Updated! Response: ${JSON.stringify(data, null, 2)}`;
            }
        }
        return data;
    } catch (err) {
        const resultDiv = document.getElementById('result');
        if (resultDiv) {
            resultDiv.textContent = "Error: " + err;
        }
    }
}   


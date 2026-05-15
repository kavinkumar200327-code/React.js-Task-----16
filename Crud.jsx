import React, { useState, useEffect } from 'react'

export default function Crud() {
    const [user, setUser] = useState([])
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")   // We creat these variables for creating the fuction.
    const [editId, setEditId] = useState(null)

    const handleEdit = (user) => {
    setName(user.name)
    setEmail(user.email)
    setPhone(user.phone)
    setEditId(user.id)
}

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then((data) => {
                setUser(data)
            })
    }, [])
    console.log(user);

    const additems = () => {
        const trimmedname = name.trim();
        const trimmedemail = email.trim();
        const trimmedphone = phone.trim();

        if (name && email && phone) {
            fetch("https://jsonplaceholder.typicode.com/users", {
                method: "POST",
                body: JSON.stringify({
                    name: trimmedname,
                    email: trimmedemail,
                    phone: trimmedphone
                }),
                headers: {
                    "content-Type": "application/json;charset = UTF-8",
                },
            })
                .then((res) => res.json())

                .then((data) => {
                    const newUser = { ...data, id: user.length + 1 }

                    setUser([...user, newUser])
                })
        }
    };

    const handleDelete = (id) => {
        fetch("https://jsonplaceholder.typicode.com/users", {
            method: "DELETE",
        })
            .then((res) => res.json())
            .then((data) => {
                setUser((user) => {
                    return user.filter((person) => person.id !== id)
                })
            })
    }

    const updateItem = () => {
    fetch(`https://jsonplaceholder.typicode.com/users/${editId}`, {
        method: "PUT",
        body: JSON.stringify({
            name: name,
            email: email,
            phone: phone
        }),
        headers: {
            "Content-Type": "application/json; charset=UTF-8",
        },
    })
        .then((res) => res.json())
        .then((data) => {
            const updatedUsers = user.map((person) =>
                person.id === editId ? { ...person, ...data } : person
            )

            setUser(updatedUsers)
            setEditId(null)
            setName("")
            setEmail("")
            setPhone("")
        })
}

    return (
        <div className="container2">
            <h1>User CRUD Application</h1>
            <table>
                <thead>
                    <tr>
                        <td>S.No</td>
                        <td>Name</td>
                        <td>Email</td>
                        <td>Phone Number</td>
                        <td>Button</td>
                        <td>Button</td>
                    </tr>
                </thead>
                <tbody>
                    {user.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                            <td> <button onClick={() => handleDelete(user.id)}>Delete</button> </td>
                            <td> <button onClick={() => handleEdit(user)}>Update</button> </td>
                        </tr>
                    ))}
                    <tr className="form">
                        <td></td>
                        <td><input type="text"
                            placeholder='Enter Your Name'
                            value={name} onChange={(e) => setName(e.target.value)} /></td>
                        <td><input type="email"
                            placeholder='Enter Your Email'
                            value={email} onChange={(e) => setEmail(e.target.value)} /></td>
                        <td><input type="text"
                            placeholder='Enter Your Number'
                            value={phone} onChange={(e) => setPhone(e.target.value)} /></td>
                        <td><button onClick={editId ? updateItem : additems}>{editId ? "Save" : "Post"}</button></td>
                    </tr>
                </tbody>
            </table>

        </div>
    )
}

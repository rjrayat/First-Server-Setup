import { use, useState } from "react";


const Info = ({data }) => {
  const loadeduUsers = use(data);
  const [users, setUsers] = useState(loadeduUsers);
  
  
  
  const userHandler = (event)=>{
    event.preventDefault();
    const name = event.target.name.value;
    const email = event.target.email.value;
    const newUser = { name, email};
    console.log(newUser);

    fetch('http://localhost:3000/users',{
      method:'POST',
      headers:{
        'content-type':'application/json'
      },
      body: JSON.stringify(newUser)
      }
    ).then(res=> res.json())
    .then(data => {
      const newUsers =[...users, data];
      setUsers(newUsers)
      console.log('Success:', data);
    })
  }
  return (
    <div>

      <form onSubmit={userHandler}>
        {/* <input type="text" name="id" placeholder="Input Id"/><br /> */}
        <input type="text" name="name" placeholder="Input User Name"/><br />
        <input type="email" name="email" placeholder="Input User Email"/><br />
        <button type="submit">Add User</button>
      </form>
      
      {

      users.map(user=> 
        <div key={user.id} style={{border:'2px solid blue', margin:'10px', padding:'10px'}}>
          <h2>Name: {user.name}</h2>
          <h3>Email: {user.email}</h3>
        </div>)
    }

    </div>
  )
}

export default Info
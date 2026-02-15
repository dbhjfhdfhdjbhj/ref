

export default function Cards({user}) {

//  const{address, city,phone, email}=user
 
 console.log(user);
 
    
  return (
    <div className="user">
<img src={user.image} alt="" className="img" />
<h2 className="name">Name:{user.firstName} SoreName:{user.lastName} </h2>
<h3 className="age">Date of boring:{user.birthDate} AllAge:{user.age}</h3>
<h3 >Heaght:{user.height} Hear:{user.color} ColorEasy:{user.type}</h3>
<h3 >MacAddress:{user.macAddress} Password:{user.password}</h3>
<h3>University:{user.university} Weight:{user.weight}</h3>
    </div>
  )
}

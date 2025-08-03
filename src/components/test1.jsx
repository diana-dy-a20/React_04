function UserProfile({ name, age, isActive }) {
  return (
    <>
      <h1>{name}</h1>
			<h3>{age}</h3>
			<h3>{isActive?'active':'not active'}</h3>
    </>
  )
}

export default UserProfile

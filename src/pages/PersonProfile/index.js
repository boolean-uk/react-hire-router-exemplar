import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

import HireForm from "./components/HireForm";

function PersonProfile({ hiredPeople, setHiredPeople }) {
	const [person, setPerson] = useState(null);
	const location = useLocation();

	useEffect(() => {
		if (!location.state) return;
		const personData = location.state.person;
		setPerson(personData);
	}, [location]);

	if (!person) return <p>Loading...</p>;

	return (
		<article>
			<h2>
				{person.name.first} {person.name.last}
			</h2>
			<img src={person.picture.large} alt={`${person.name.first} ${person.name.last}`} />
			<p>Email: {person.email}</p>
			<p>Phone: {person.phone}</p>
			<p>
				Location: {person.location.city}, {person.location.country}
			</p>
			<p>Age: {person.dob.age}</p>
			<p>Gender: {person.gender}</p>
			<p>Nationality: {person.nat}</p>

			<HireForm person={person} hiredPeople={hiredPeople} setHiredPeople={setHiredPeople} />
		</article>
	);
}

export default PersonProfile;

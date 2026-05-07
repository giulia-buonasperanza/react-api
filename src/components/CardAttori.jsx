/*{
   "id": 1,
   "name": "Meryl Streep",
   "birth_year": 1949,
   "nationality": "American",
   "known_for": [
     "The Devil Wears Prada",
     "Sophie's Choice",
     "Kramer vs. Kramer"
   ],
   "awards": ["3 Academy Awards", "9 Golden Globe Awards"],
   "biography": "Meryl Streep is considered one of the greatest actresses of her generation and has received numerous accolades for her versatile performances.",
   "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Meryl_Streep_interview_at_Festival_de_Cannes_2024_%28cropped_2%29.jpg/250px-Meryl_Streep_interview_at_Festival_de_Cannes_2024_%28cropped_2%29.jpg"
 }*/


function CardAttori({ attrici }) {
    return (
        <div className="card card-attrice h-100">
            <div>
                <img src={attrici.image} alt={attrici.name} className="img-attrice card-img-top" />
            </div>
            <div className="card-body d-flex flex-column">
                <h5 className="card-title nome-attrice">{attrici.name}</h5>
                <p><strong>Anno di Nascita:</strong>{attrici.birth_year}</p>
                <p><strong>Nazionalità:</strong>{attrici.nationality}</p>
                <p className="bio"><strong>Biografia:</strong>{attrici.biography}</p>
                <div className="mt-2">
                    <p className="awards"><strong>Riconoscimenti:</strong></p>
                    <ul>
                        {attrici.awards.map((award, id) => (
                            <li key={id}>{award}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}
export default CardAttori
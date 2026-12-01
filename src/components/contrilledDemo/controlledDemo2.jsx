import { useState } from "react";
import { Navbar2 } from "../../Controlled-Component/navbar2";
import { Table } from "../../Controlled-Component/Table";

export function ControlledDemo2(){

    const [Movies] = useState([
  {
    "SrNo": 1,
    "Movie Name": "Kalki 2898 AD",
    "Date": "2026-11-15",
    "Genre": "Sci-Fi, Action",
    "Available": true,
  },
  {
    "SrNo": 2,
    "Movie Name": "Inception",
    "Date": "2026-11-18",
    "Genre": "Sci-Fi, Thriller",
    "Available": true,

  },
  {
    "SrNo": 3,
    "Movie Name": "RRR",
    "Date": "2026-11-20",
    "Genre": "Action, Drama",
    "Available": false,
  },
  {
    "SrNo": 4,
    "Movie Name": "The Dark Knight",
    "Date": "2026-11-22",
    "Genre": "Action, Crime",
    "Available": true,
  },
  {
    "SrNo": 5,
    "Movie Name": "Interstellar",
    "Date": "2026-11-25",
    "Genre": "Sci-Fi, Adventure",
    "Available": false,

  },
  {
    "SrNo": 6,
    "Movie Name": "Pushpa 2: The Rule",
    "Date": "2026-11-27",
    "Genre": "Action, Thriller",
    "Available": true,
   
  },
  {
    "SrNo": 7,
    "Movie Name": "Spirited Away",
    "Date": "2026-11-29",
    "Genre": "Animation, Fantasy",
    "Available": true,
  }
]
)

    return(
        <>
        <Navbar2 logo='bi bi-film' brandName='AAA Cinema' userName='John' navItems={['Home', 'Plays', 'Events', 'Sports','Offers']} />
        <Table data={Movies} />
        </>
    );
}